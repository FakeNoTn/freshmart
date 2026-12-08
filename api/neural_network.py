import numpy as np


class NeuralNetwork:

    def __init__(
        self,
        input_features,
        hidden_neurons=16,
        output_classes=3,
        learning_rate=0.01
    ):

        self.f = input_features
        self.h = hidden_neurons
        self.k = output_classes

        self.lr = learning_rate

        self.w1 = (
            np.random.randn(
                self.f,
                self.h
            ) * 0.01
        )

        self.b1 = np.zeros(
            (1, self.h)
        )

        self.w2 = (
            np.random.randn(
                self.h,
                self.k
            ) * 0.01
        )

        self.b2 = np.zeros(
            (1, self.k)
        )

        self.mw1 = np.zeros_like(
            self.w1
        )

        self.mw2 = np.zeros_like(
            self.w2
        )

        self.mb1 = np.zeros_like(
            self.b1
        )

        self.mb2 = np.zeros_like(
            self.b2
        )

        self.vw1 = np.zeros_like(
            self.w1
        )

        self.vw2 = np.zeros_like(
            self.w2
        )

        self.vb1 = np.zeros_like(
            self.b1
        )

        self.vb2 = np.zeros_like(
            self.b2
        )

        self.beta_one = 0.9
        self.beta_two = 0.999

        self.t = 0

        self.loss_trace = []

    def relu(self, z):

        return np.maximum(0, z)

    def relu_prime(self, z):

        return (z > 0).astype(float)

    def softmax(self, z):

        stabilized_logits = (
            z -
            np.max(
                z,
                axis=1,
                keepdims=True
            )
        )

        e_z = np.exp(
            stabilized_logits
        )

        return (
            e_z
            /
            np.sum(
                e_z,
                axis=1,
                keepdims=True
            )
        )

    def loss(
        self,
        y,
        y_hat,
        n
    ):

        y_hat = np.clip(
            y_hat,
            1e-10,
            1 - 1e-10
        )

        return (
            1 / n
        ) * np.sum(
            -(y * np.log(y_hat))
        )

    def forward(
        self,
        x
    ):

        z1 = (
            x @ self.w1
            +
            self.b1
        )

        a1 = self.relu(z1)

        z2 = (
            a1 @ self.w2
            +
            self.b2
        )

        y_hat = self.softmax(z2)

        return (
            z1,
            a1,
            z2,
            y_hat
        )

    def train(
        self,
        x_train,
        y_train,
        epochs=300
    ):

        n_samples = (
            x_train.shape[0]
        )

        for epoch in range(
            epochs
        ):

            (
                z1,
                a1,
                z2,
                y_hat
            ) = self.forward(
                x_train
            )

            error2 = (
                y_hat
                -
                y_train
            )

            error1 = (
                self.relu_prime(z1)
                *
                (
                    error2
                    @
                    self.w2.T
                )
            )

            l = self.loss(
                y_train,
                y_hat,
                n_samples
            )

            self.loss_trace.append(
                l
            )

            dl_dw2 = (
                1 / n_samples
            ) * (
                a1.T
                @
                error2
            )

            dl_db2 = (
                1 / n_samples
            ) * np.sum(
                error2,
                axis=0,
                keepdims=True
            )

            dl_dw1 = (
                1 / n_samples
            ) * (
                x_train.T
                @
                error1
            )

            dl_db1 = (
                1 / n_samples
            ) * np.sum(
                error1,
                axis=0,
                keepdims=True
            )

            self.mw2 = (
                self.beta_one
                * self.mw2
                +
                (
                    1
                    -
                    self.beta_one
                )
                * dl_dw2
            )

            self.mw1 = (
                self.beta_one
                * self.mw1
                +
                (
                    1
                    -
                    self.beta_one
                )
                * dl_dw1
            )

            self.vw2 = (
                self.beta_two
                * self.vw2
                +
                (
                    1
                    -
                    self.beta_two
                )
                * (dl_dw2 ** 2)
            )

            self.vw1 = (
                self.beta_two
                * self.vw1
                +
                (
                    1
                    -
                    self.beta_two
                )
                * (dl_dw1 ** 2)
            )

            self.t += 1

            mw2_hat = (
                self.mw2
                /
                (
                    1
                    -
                    self.beta_one
                    ** self.t
                )
            )

            mw1_hat = (
                self.mw1
                /
                (
                    1
                    -
                    self.beta_one
                    ** self.t
                )
            )

            vw2_hat = (
                self.vw2
                /
                (
                    1
                    -
                    self.beta_two
                    ** self.t
                )
            )

            vw1_hat = (
                self.vw1
                /
                (
                    1
                    -
                    self.beta_two
                    ** self.t
                )
            )

            self.w2 -= (
                self.lr
                *
                (
                    mw2_hat
                    /
                    (
                        np.sqrt(
                            vw2_hat
                        )
                        +
                        1e-8
                    )
                )
            )

            self.w1 -= (
                self.lr
                *
                (
                    mw1_hat
                    /
                    (
                        np.sqrt(
                            vw1_hat
                        )
                        +
                        1e-8
                    )
                )
            )

            self.mb2 = (
                self.beta_one
                * self.mb2
                +
                (
                    1
                    -
                    self.beta_one
                )
                * dl_db2
            )

            self.vb2 = (
                self.beta_two
                * self.vb2
                +
                (
                    1
                    -
                    self.beta_two
                )
                * (dl_db2 ** 2)
            )

            self.mb1 = (
                self.beta_one
                * self.mb1
                +
                (
                    1
                    -
                    self.beta_one
                )
                * dl_db1
            )

            self.vb1 = (
                self.beta_two
                * self.vb1
                +
                (
                    1
                    -
                    self.beta_two
                )
                * (dl_db1 ** 2)
            )

            mb2_hat = (
                self.mb2
                /
                (
                    1
                    -
                    self.beta_one
                    ** self.t
                )
            )

            vb2_hat = (
                self.vb2
                /
                (
                    1
                    -
                    self.beta_two
                    ** self.t
                )
            )

            mb1_hat = (
                self.mb1
                /
                (
                    1
                    -
                    self.beta_one
                    ** self.t
                )
            )

            vb1_hat = (
                self.vb1
                /
                (
                    1
                    -
                    self.beta_two
                    ** self.t
                )
            )

            self.b2 -= (
                self.lr
                *
                (
                    mb2_hat
                    /
                    (
                        np.sqrt(
                            vb2_hat
                        )
                        +
                        1e-8
                    )
                )
            )

            self.b1 -= (
                self.lr
                *
                (
                    mb1_hat
                    /
                    (
                        np.sqrt(
                            vb1_hat
                        )
                        +
                        1e-8
                    )
                )
            )

            if epoch % 50 == 0:
                print(
                    f"Epoch {epoch} Loss {l:.4f}"
                )

    def predict(
        self,
        x
    ):

        (
            _,
            _,
            _,
            y_hat
        ) = self.forward(x)

        return np.argmax(
            y_hat,
            axis=1
        )

    def predict_proba(
        self,
        x
    ):

        (
            _,
            _,
            _,
            y_hat
        ) = self.forward(x)

        return y_hat

    def save(
        self,
        path
    ):

        np.savez(
            path,
            w1=self.w1,
            b1=self.b1,
            w2=self.w2,
            b2=self.b2
        )

    def load(
        self,
        path
    ):

        model = np.load(path)

        self.w1 = model["w1"]
        self.b1 = model["b1"]
        self.w2 = model["w2"]
        self.b2 = model["b2"]