
import pandas as pd
import numpy as np


class DataProcessor:

    def __init__(self, csv_path):

        self.csv_path = csv_path
        self.df = None

    def load_data(self):

        self.df = pd.read_csv(
            self.csv_path,
            dtype={"StateHoliday": str}
        )

        self.df["Date"] = pd.to_datetime(
            self.df["Date"]
        )

        return self.df

    def create_features(self):

        self.df = self.df.sort_values(
            ["Store", "Date"]
        )

        self.df["open_day_sales"] = (
            self.df["Sales"]
            .where(
                self.df["Open"] == 1
            )
        )

        self.df["open_day_customers"] = (
            self.df["Customers"]
            .where(
                self.df["Open"] == 1
            )
        )

        # 30 DAY SALES

        self.df["avg_sales_last_30_open_days"] = (
            self.df.groupby("Store")
            ["open_day_sales"]
            .transform(
                lambda x:
                x.shift(1)
                .rolling(
                    window=30,
                    min_periods=1
                )
                .mean()
            )
        )

        self.df["avg_customers_last_30_open_days"] = (
            self.df.groupby("Store")
            ["open_day_customers"]
            .transform(
                lambda x:
                x.shift(1)
                .rolling(
                    window=30,
                    min_periods=1
                )
                .mean()
            )
        )

        # 7 DAY SALES

        self.df["sales_last_7_days"] = (
            self.df.groupby("Store")
            ["open_day_sales"]
            .transform(
                lambda x:
                x.shift(1)
                .rolling(
                    window=7,
                    min_periods=1
                )
                .mean()
            )
        )

        self.df["customers_last_7_days"] = (
            self.df.groupby("Store")
            ["open_day_customers"]
            .transform(
                lambda x:
                x.shift(1)
                .rolling(
                    window=7,
                    min_periods=1
                )
                .mean()
            )
        )

        self.df["sales_last_7_days"] = (
            self.df["sales_last_7_days"]
            .fillna(0)
        )

        self.df["customers_last_7_days"] = (
            self.df["customers_last_7_days"]
            .fillna(0)
        )

        self.df["avg_sales_last_30_open_days"] = (
            self.df["avg_sales_last_30_open_days"]
            .fillna(0)
        )

        self.df["avg_customers_last_30_open_days"] = (
            self.df["avg_customers_last_30_open_days"]
            .fillna(0)
        )

        # CALENDAR FEATURES

        self.df["Month"] = (
            self.df["Date"]
            .dt.month
        )

        self.df["WeekOfYear"] = (
            self.df["Date"]
            .dt.isocalendar()
            .week
            .astype(int)
        )

        # TARGETS

        self.df["future_7_day_sales"] = (
            self.df.groupby("Store")
            ["Sales"]
            .transform(
                lambda x:
                x[::-1]
                .rolling(
                    window=7,
                    min_periods=7
                )
                .sum()
                .shift(1)
                [::-1]
            )
        )

        self.df["expected_7_day_sales"] = (
            self.df["avg_sales_last_30_open_days"]
            * 7
        )

        self.df["demand_ratio"] = (
            self.df["future_7_day_sales"]
            /
            self.df["expected_7_day_sales"]
        )

        return self.df

    def create_targets(self):

        self.df = self.df[
            self.df["expected_7_day_sales"] > 0
        ]

        q1 = (
            self.df["demand_ratio"]
            .quantile(0.33)
        )

        q2 = (
            self.df["demand_ratio"]
            .quantile(0.66)
        )

        def demand_class(x):

            if x < q1:
                return 0

            elif x < q2:
                return 1

            else:
                return 2

        self.df["demand_class"] = (
            self.df["demand_ratio"]
            .apply(demand_class)
        )

        self.df = self.df.dropna(
            subset=[
                "future_7_day_sales",
                "demand_ratio"
            ]
        )

        return self.df

    def create_model_data(self):

        state_dummies = pd.get_dummies(
            self.df["StateHoliday"],
            prefix="StateHoliday"
        ).astype(int)

        X = pd.concat(
            [
                self.df[
                    [
                        "avg_sales_last_30_open_days",
                        "avg_customers_last_30_open_days",
                        "sales_last_7_days",
                        "customers_last_7_days",
                        "Month",
                        "WeekOfYear",
                        "Promo",
                        "DayOfWeek",
                        "SchoolHoliday",
                        "Open"
                    ]
                ],
                state_dummies
            ],
            axis=1
        )

        demand_labels = (
            self.df["demand_class"]
            .values
        )

        y_classification = (
            np.eye(3)[
                demand_labels
            ]
        )

        y_regression = (
            self.df["future_7_day_sales"]
            .values
            .reshape(-1, 1)
        )

        return (
            X.values,
            y_classification,
            y_regression
        )

    def train_test_split(
        self,
        X,
        y_classification,
        y_regression,
        test_size=0.2
    ):

        indices = np.random.permutation(
            len(X)
        )

        X = X[indices]

        y_classification = (
            y_classification[indices]
        )

        y_regression = (
            y_regression[indices]
        )

        split = int(
            (1 - test_size)
            * len(X)
        )

        x_train = X[:split]
        x_test = X[split:]

        y_train_class = (
            y_classification[:split]
        )

        y_test_class = (
            y_classification[split:]
        )

        y_train_reg = (
            y_regression[:split]
        )

        y_test_reg = (
            y_regression[split:]
        )

        x_mean = (
            x_train.mean(axis=0)
        )

        x_std = (
            x_train.std(axis=0)
        )

        x_std = np.where(
            x_std == 0,
            1,
            x_std
        )

        x_train = (
            x_train - x_mean
        ) / x_std

        x_test = (
            x_test - x_mean
        ) / x_std

        return (
            x_train,
            x_test,
            y_train_class,
            y_test_class,
            y_train_reg,
            y_test_reg,
            x_mean,
            x_std
        )

    def process(self):

        self.load_data()

        self.create_features()

        self.create_targets()

        X, y_classification, y_regression = (
            self.create_model_data()
        )

        return self.train_test_split(
            X,
            y_classification,
            y_regression
        )
