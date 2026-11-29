
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
import random
from collections import deque

app = FastAPI(
    title="AgriVision API",
    description="Smart Agriculture IoT Monitoring Backend",
    version="1.0.0"
)

# Allow frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Store last 50 sensor readings
sensor_history = deque(maxlen=50)
# Home API
@app.get("/")
def home():
    return {
        "message": "Welcome to AgriVision Smart Agriculture API",
        "status": "Backend Running"
    }

# Sensor API
@app.get("/api/sensors")
def get_sensor_data():
    

    data = {
        "temperature": round(random.uniform(22, 38), 1),
        "humidity": random.randint(30, 90),
        "soil_moisture": random.randint(15, 95),
        "water_level": random.randint(20, 100),
        "timestamp": datetime.now().isoformat()
    }

    # Save sensor reading in history
    sensor_history.append(data)

    return data
# Get Sensor Reading History

@app.get("/api/sensors/history")
def get_sensor_history():

    return {
        "total_records": len(sensor_history),
        "history": list(sensor_history)
    }

# System Status API
@app.get("/api/status")
def get_system_status():
    return {
        "system": "AgriVision",
        "status": "Online",
        "monitoring": True
    }
