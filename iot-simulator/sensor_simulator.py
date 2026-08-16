import random
import time
import requests

API = "http://localhost:8000"

while True:
    payload = {
        "temperature": round(random.uniform(28, 38), 1),
        "humidity": round(random.uniform(50, 75), 1),
        "bridgeVibration": round(random.uniform(2, 6), 2),
        "waterLevel": round(random.uniform(55, 88), 1),
    }

    print("SIMULATED SENSOR DATA:", payload)

    # The MVP backend generates its own stream.
    # This script is a placeholder for the next MQTT phase.
    time.sleep(2)
