{
  "testPlan": {
    "name": "SEC_IoT_Performance_Test",
    "threads": [
      {
        "name": "IoT_Sensor_Threads",
        "threadCount": 100,
        "rampUp": 60,
        "loopCount": -1,
        "samplers": [
          {
            "name": "IoT_Data_Request",
            "type": "HTTP_REQUEST",
            "url": "http://edge-server-1:8080/function/iot-data-processing",
            "method": "POST",
            "headers": [
              {
                "name": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "type": "RAW",
              "content": "{\"temperature\": ${__Random(0,100)}, \"humidity\": ${__Random(0,100)}, \"device_id\": \"sensor_${__threadNum}\", \"timestamp\": ${__time(yyyy-MM-dd HH:mm:ss)} }"
            },
            "assertions": [
              {
                "type": "RESPONSE_CODE",
                "value": "200"
              }
            ]
          }
        ],
        "listeners": [
          {
            "type": "SUMMARY_REPORT",
            "fileName": "sec_iot_performance.csv"
          },
          {
            "type": "LATENCY_REPORT",
            "fileName": "sec_iot_latency.csv"
          }
        ]
      }
    ]
  }
}