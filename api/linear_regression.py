
import numpy as np


class LinearRegression:

    def __init__(self):

        self.w = None
        self.b = None

    def fit(
        self,
        x_train,
        y_train
    ):

        ones = np.ones(
            (x_train.shape[0], 1)
        )

        X = np.hstack(
            [ones, x_train]
        )

        theta = (
            np.linalg.pinv(X)
            @
            y_train
        )

        self.b = theta[0]

        self.w = theta[1:]

        print(
            "Linear Regression trained using Normal Equation."
        )

    def predict(
        self,
        x
    ):

        return (
            x @ self.w
            +
            self.b
        )

    def evaluate(
        self,
        x_test,
        y_test
    ):

        predictions = (
            self.predict(x_test)
        )

        mse = np.mean(
            (
                y_test
                -
                predictions
            ) ** 2
        )

        rmse = np.sqrt(mse)

        mae = np.mean(
            np.abs(
                y_test
                -
                predictions
            )
        )

        r2 = (
            1
            -
            (
                np.sum(
                    (
                        y_test
                        -
                        predictions
                    ) ** 2
                )
                /
                np.sum(
                    (
                        y_test
                        -
                        np.mean(y_test)
                    ) ** 2
                )
            )
        )

        return {

            "mse": float(mse),

            "rmse": float(rmse),

            "mae": float(mae),

            "r2": float(r2)
        }

    def save(
        self,
        path
    ):

        np.savez(
            path,
            w=self.w,
            b=self.b
        )

    def load(
        self,
        path
    ):

        model = np.load(path)

        self.w = model["w"]

        self.b = model["b"]
