import os
import numpy as np

from neural_network import NeuralNetwork
from linear_regression import LinearRegression


class ModelManager:

    def __init__(self):

        self.neural_network = None
        self.linear_regression = None

        self.x_mean = None
        self.x_std = None
        
        # Resolve base directory relative to the file location (essential for serverless environment)
        self.base_dir = os.path.dirname(os.path.abspath(__file__))

    def get_path(self, relative_path):
        if not os.path.isabs(relative_path):
            return os.path.join(self.base_dir, relative_path)
        return relative_path

    def set_scaler(
        self,
        x_mean,
        x_std
    ):

        self.x_mean = x_mean
        self.x_std = x_std

    def save_scaler(
        self,
        path="saved_models/scaler.npz"
    ):

        np.savez(
            self.get_path(path),
            x_mean=self.x_mean,
            x_std=self.x_std
        )

    def load_scaler(
        self,
        path="saved_models/scaler.npz"
    ):

        scaler = np.load(self.get_path(path))

        self.x_mean = scaler["x_mean"]
        self.x_std = scaler["x_std"]

    def save_neural_network(
        self,
        neural_network,
        path="saved_models/neural_network.npz"
    ):

        neural_network.save(self.get_path(path))

    def load_neural_network(
        self,
        input_features,
        hidden_neurons=16,
        output_classes=3,
        path="saved_models/neural_network.npz"
    ):

        nn = NeuralNetwork(
            input_features=input_features,
            hidden_neurons=hidden_neurons,
            output_classes=output_classes
        )

        nn.load(self.get_path(path))

        self.neural_network = nn

        return nn

    def save_linear_regression(
        self,
        linear_regression,
        path="saved_models/linear_regression.npz"
    ):

        linear_regression.save(self.get_path(path))

    def load_linear_regression(
        self,
        path="saved_models/linear_regression.npz"
    ):

        lr = LinearRegression()

        lr.load(self.get_path(path))

        self.linear_regression = lr

        return lr

    def save_all(
        self,
        neural_network,
        linear_regression,
        x_mean,
        x_std
    ):

        self.save_neural_network(
            neural_network
        )

        self.save_linear_regression(
            linear_regression
        )

        self.set_scaler(
            x_mean,
            x_std
        )

        self.save_scaler()

        print(
            "All models saved successfully."
        )

    def load_all(
        self,
        input_features,
        hidden_neurons=16,
        output_classes=3
    ):

        self.load_scaler()

        self.load_neural_network(
            input_features=input_features,
            hidden_neurons=hidden_neurons,
            output_classes=output_classes
        )

        self.load_linear_regression()

        print(
            "All models loaded successfully."
        )

        return (
            self.neural_network,
            self.linear_regression,
            self.x_mean,
            self.x_std
        )

    def standardize(
        self,
        x
    ):

        return (
            x - self.x_mean
        ) / self.x_std

    def predict_demand(
        self,
        x
    ):

        x = self.standardize(x)

        prediction = (
            self.neural_network
            .predict(x)
        )

        return int(
            prediction[0]
        )

    def forecast_sales(
        self,
        x
    ):

        x = self.standardize(x)

        prediction = (
            self.linear_regression
            .predict(x)
        )

        return float(
            prediction[0][0]
        )