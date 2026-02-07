import json

def handle(req):
    """
    SEC IoT Data Processing Function: Filters noise and detects abnormal temperature values.
    Input: JSON string with IoT sensor data (temperature, humidity, device_id, timestamp)
    Output: JSON string with processed data and alert status
    """
    # Parse input data
    data = json.loads(req)
    temperature = data.get("temperature")
    humidity = data.get("humidity")
    device_id = data.get("device_id")
    timestamp = data.get("timestamp")
    
    # Filter noise: Ignore temperature values outside 0-100°C (unrealistic for IoT sensors)
    if not (0 <= temperature <= 100):
        processed_data = {
            "device_id": device_id,
            "timestamp": timestamp,
            "temperature": None,
            "humidity": humidity,
            "alert": False,
            "status": "invalid_data"
        }
        return json.dumps(processed_data)
    
    # Detect abnormal temperature ( > 35°C or < 5°C)
    alert = temperature > 35 or temperature < 5
    
    # Prepare processed data
    processed_data = {
        "device_id": device_id,
        "timestamp": timestamp,
        "temperature": temperature,
        "humidity": humidity,
        "alert": alert,
        "status": "normal" if not alert else "abnormal"
    }
    
    return json.dumps(processed_data)