"""
Module provides tests to test the `water_benchmark_hub.batadal.batadal` module.
"""
import numpy as np
from water_benchmark_hub import load

from .utils import get_temp_folder


def test_batadal():
    res = load("BATADAL")

    assert res.get_meta_info() != {}

    data = res.load_data(download_dir=get_temp_folder())
    assert data is not None

    data = res.load_data(download_dir=get_temp_folder(), return_X_y=True)
    assert data is not None

    data = res.load_data(download_dir=get_temp_folder(), return_X_y=True,
                         return_ground_truth=True)
    assert data is not None

    data = res.load_data(download_dir=get_temp_folder(), return_X_y=True,
                         return_ground_truth=True, return_features_desc=True)
    assert data is not None


def test_batadal_ground_truth():
    res = load("BATADAL")

    data = res.load_data(download_dir=get_temp_folder(), return_X_y=True,
                         return_ground_truth=True)

    # The test set comes with all of its sensor data and one label per hourly row
    X_test, y_test_truth = data["test"]
    assert X_test.ndim == 2
    assert X_test.shape[0] == y_test_truth.shape[0]
    assert np.sum(y_test_truth) > 0

    # Every hour labelled as an attack in the second training set lies inside
    # one of the attack windows of the ground truth
    X_train_2, y_train_2, y_train_2_truth = data["train_2"]
    assert X_train_2.shape[0] == y_train_2_truth.shape[0]
    assert np.sum(y_train_2) > 0
    assert np.all(y_train_2_truth[y_train_2 == 1] == 1)
