---
title: "SWaT Dataset: Secure Water Treatment System"
id: "swat-secure-water-treatment"
permalink: /benchmarks/swat-secure-water-treatment.html
collection: benchmarks
layout: benchmark  
---

## Description
The `SWaT Dataset: Secure Water Treatment System` contains sensor and actuator measurements collected from the Secure Water Treatment (SWaT) testbed. It includes both normal operational data and cyber-attack scenarios, simulating real-world industrial control system intrusions. The dataset is suitable for research in anomaly detection, intrusion detection, cybersecurity, and machine learning applications in critical infrastructure.

The SWaT dataset is a benchmark dataset widely used in industrial control system (ICS) security research. It consists of time-series sensor and actuator data collected from a real-world water treatment testbed. It includes both normal and attack scenarios, making it highly suitable for tasks such as anomaly detection, intrusion detection, time-series classification, and ICS fault detection.

## How to use: 

The dataset contains timestamped measurements from various sensors and actuators across multiple stages of the water treatment process.
Key columns include:

- Timestamp -- Date and time of the recorded data point
- FIT101 -- Flow Indicator Transmitter at stage 1
- LIT101 -- Level Indicator Transmitter at stage 1
- MV101 -- Motorized Valve at stage 1
- P101, P102 -- Pumps at stage 1
- AIT201, AIT202, AIT203 -- Analyzer Indicators for pH, conductivity, and ORP at stage 2
- FIT201 -- Flow Indicator Transmitter at stage 2
- MV201 -- Motorized Valve at stage 2
- P201, P202, P203, P204, P205, P206 -- Pumps at stage 2
- DPIT301 -- Differential Pressure Indicator Transmitter at stage 3
- FIT301, LIT301 -- Flow and Level indicators at stage 3
- MV301, MV302, MV303, MV304 -- Motorized Valves at stage 3
- P301, P302 -- Pumps at stage 3
- AIT401, AIT402 -- Analyzer Indicators at stage 4
- FIT401, LIT401 -- Flow and Level indicators at stage 4
- P401, P402, P403, P404 -- Pumps at stage 4
- UV401 -- UV disinfection unit
- AIT501, AIT502, AIT503, AIT504 -- Analyzer Indicators at stage 5
- FIT501, FIT502, FIT503, FIT504 -- Flow indicators at stage 5
- P501, P502 -- Pumps at stage 5
- PIT501, PIT502, PIT503 -- Pressure Indicator Transmitters at stage 5
- FIT601 -- Flow Indicator Transmitter at stage 6
- P601, P602, P603 -- Pumps at stage 6
- Normal/Attack -- Label indicating whether the data point corresponds to normal or attack operation

Files Included:

- normal.csv -- Normal operational data
- attack.csv -- Cyber attack data
- merged.csv -- Combined data (normal + attack)

Use Cases:

- Anomaly detection in industrial control systems
- Binary or multiclass classification for attack type detection
- Real-time monitoring systems for critical infrastructure
- Time-series forecasting under adversarial conditions

For more information (incl. starter code and Jupyter notebooks) see its [Kaggle page](https://www.kaggle.com/datasets/vishala28/swat-dataset-secure-water-treatment-system/data)

## Reference
Agrawal, Vishal (2025). SWaT Dataset: Secure Water Treatment System. _Kaggle_. [<i class="bi bi-link"></i>](https://www.kaggle.com/datasets/vishala28/swat-dataset-secure-water-treatment-system/data)
