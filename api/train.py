import numpy as np

from data_processor import DataProcessor
from neural_network import NeuralNetwork
from linear_regression import LinearRegression
from model_manager import ModelManager


CSV_PATH = "train.csv"


print("Loading and processing data...")

processor = DataProcessor(
    CSV_PATH
)

(
    x_train,
    x_test,
    y_train_class,
    y_test_class,
    y_train_reg,
    y_test_reg,
    x_mean,
    x_std
) = processor.process()


print("Data processing complete.")
print("Training Samples:", x_train.shape[0])
print("Testing Samples:", x_test.shape[0])


# =====================================
# DEMAND CLASSIFICATION MODEL
# =====================================

print("\nTraining Neural Network...")

input_features = x_train.shape[1]

nn = NeuralNetwork(
    input_features=input_features,
    hidden_neurons=16,
    output_classes=3,
    learning_rate=0.01
)

nn.train(
    x_train,
    y_train_class,
    epochs=1000
)

pred = nn.predict(
    x_test
)

true = np.argmax(
    y_test_class,
    axis=1
)

accuracy = np.mean(
    pred == true
)

print(
    "\nNeural Network Accuracy:",
    accuracy
)

confusion_matrix = np.zeros(
    (3, 3),
    dtype=int
)

np.add.at(
    confusion_matrix,
    (true, pred),
    1
)

print(
    "\nConfusion Matrix:"
)

print(
    confusion_matrix
)


# =====================================
# SALES FORECASTING MODEL
# =====================================

print(
    "\nTraining Linear Regression..."
)

lr = LinearRegression()

lr.fit(
    x_train,
    y_train_reg
)

metrics = lr.evaluate(
    x_test,
    y_test_reg
)

print(
    "\nLinear Regression Metrics"
)

print(
    "MSE:",
    metrics["mse"]
)

print(
    "RMSE:",
    metrics["rmse"]
)

print(
    "MAE:",
    metrics["mae"]
)
print("R2:", metrics["r2"])

# =====================================
# SAVE EVERYTHING
# =====================================

print(
    "\nSaving Models..."
)

manager = ModelManager()

manager.save_all(
    neural_network=nn,
    linear_regression=lr,
    x_mean=x_mean,
    x_std=x_std
)

print(
    "\nTraining Complete."
)

print(
    "Files Saved:"
)

print(
    "saved_models/neural_network.npz"
)

print(
    "saved_models/linear_regression.npz"
)

print(
    "saved_models/scaler.npz"
)
