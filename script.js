
// ======================================
// AgriVision - Smart Agriculture IoT
// Complete Sensor Simulation System
// ======================================


// 1. Initial Sensor Values

let temperature = 28.5;
let humidity = 65;
let moisture = 72;
let water = 80;


// 2. Get HTML Elements

const tempElement = document.getElementById("temperature");
const humidityElement = document.getElementById("humidity");
const moistureElement = document.getElementById("moisture");
const waterElement = document.getElementById("water");

const irrigationStatus = document.getElementById("irrigationStatus");


// 3. Common Status Updater

function setStatus(element, message, type) {

    element.textContent = message;
    element.className = type;

}


// 4. Update System Status

function updateSystemStatus() {

    const tempStatus = document.getElementById("tempStatus");
    const humidityStatus = document.getElementById("humidityStatus");
    const soilStatus = document.getElementById("soilStatus");
    const waterStatus = document.getElementById("waterStatus");

    // Temperature Status

    if (temperature > 35) {
        setStatus(tempStatus, "Critical", "critical");
    }
    else if (temperature > 32) {
        setStatus(tempStatus, "Warning", "warning");
    }
    else {
        setStatus(tempStatus, "Normal", "good");
    }


    // Humidity Status

    if (humidity < 30 || humidity > 85) {
        setStatus(humidityStatus, "Critical", "critical");
    }
    else if (humidity < 40 || humidity > 75) {
        setStatus(humidityStatus, "Warning", "warning");
    }
    else {
        setStatus(humidityStatus, "Good", "good");
    }


    // Soil Moisture Status

    if (moisture < 30) {
        setStatus(soilStatus, "Critical", "critical");
    }
    else if (moisture < 45) {
        setStatus(soilStatus, "Warning", "warning");
    }
    else {
        setStatus(soilStatus, "Healthy", "good");
    }


    // Water Level Status

    if (water < 20) {
        setStatus(waterStatus, "Critical", "critical");
    }
    else if (water < 40) {
        setStatus(waterStatus, "Low", "warning");
    }
    else {
        setStatus(waterStatus, "Available", "good");
    }

}


// 5. Update Sensor Card Labels

function updateCardLabels() {

    const tempCard = document.getElementById("tempCardStatus");
    const humidityCard = document.getElementById("humidityCardStatus");
    const soilCard = document.getElementById("soilCardStatus");
    const waterCard = document.getElementById("waterCardStatus");

    if (temperature > 35) {
        setStatus(tempCard, "● High temperature", "critical");
    }
    else if (temperature > 32) {
        setStatus(tempCard, "● Temperature warning", "warning");
    }
    else {
        setStatus(tempCard, "● Normal condition", "good");
    }

    if (humidity < 30 || humidity > 85) {
        setStatus(humidityCard, "● Critical humidity", "critical");
    }
    else if (humidity < 40 || humidity > 75) {
        setStatus(humidityCard, "● Humidity warning", "warning");
    }
    else {
        setStatus(humidityCard, "● Good condition", "good");
    }

    if (moisture < 30) {
        setStatus(soilCard, "● Soil is dry", "critical");
    }
    else if (moisture < 45) {
        setStatus(soilCard, "● Low soil moisture", "warning");
    }
    else {
        setStatus(soilCard, "● Healthy soil", "good");
    }

    if (water < 20) {
        setStatus(waterCard, "● Critical water level", "critical");
    }
    else if (water < 40) {
        setStatus(waterCard, "● Low water level", "warning");
    }
    else {
        setStatus(waterCard, "● Sufficient water", "good");
    }

}


// 6. Update AI Insight

function updateAIInsight() {

    const insight = document.getElementById("aiInsight");

    if (moisture < 30) {
        insight.textContent =
            "Soil moisture is critically low. Irrigation is recommended immediately.";
    }
    else if (temperature > 35) {
        insight.textContent =
            "High temperature detected. Monitor crop conditions and soil moisture.";
    }
    else if (water < 20) {
        insight.textContent =
            "Water supply is critically low. Check the water storage tank.";
    }
    else if (moisture < 45) {
        insight.textContent =
            "Soil moisture is decreasing. Monitor irrigation requirements.";
    }
    else {
        insight.textContent =
            "Your farm conditions are currently suitable for healthy crop growth.";
    }

}


// 7. Smart Irrigation Recommendation

function updateIrrigation() {

    if (moisture < 30) {

        irrigationStatus.textContent =
            "⚠️ Critical! Soil is very dry. Immediate irrigation is recommended.";

        irrigationStatus.style.background = "#49251f";
        irrigationStatus.style.color = "#ff9c83";

    }

    else if (moisture < 45) {

        irrigationStatus.textContent =
            "💧 Warning! Soil moisture is decreasing. Prepare irrigation.";

        irrigationStatus.style.background = "#42351d";
        irrigationStatus.style.color = "#f5cf75";

    }

    else {

        irrigationStatus.textContent =
            "🌱 Soil moisture is healthy. Irrigation is not required.";

        irrigationStatus.style.background = "#203a29";
        irrigationStatus.style.color = "#83e69c";

    }

}


// 8. Update Dashboard

function updateDashboard() {

    tempElement.textContent = temperature + "°C";
    humidityElement.textContent = humidity + "%";
    moistureElement.textContent = moisture + "%";
    waterElement.textContent = water + "%";

    updateSystemStatus();
    updateCardLabels();
    updateAIInsight();
    updateIrrigation();

}


// 9. Chart Initial Data

let timeLabels = [];
let temperatureData = [];
let moistureData = [];

for (let i = 0; i < 7; i++) {

    timeLabels.push("Reading " + (i + 1));

    temperatureData.push(26 + Math.random() * 6);

    moistureData.push(40 + Math.random() * 40);

}


// 10. Create Live Chart

const chartCanvas = document.getElementById("sensorChart");

const sensorChart = new Chart(chartCanvas, {

    type: "line",

    data: {

        labels: timeLabels,

        datasets: [

            {
                label: "Temperature (°C)",
                data: temperatureData,
                borderColor: "#f5a65b",
                backgroundColor: "rgba(245,166,91,0.1)",
                borderWidth: 2,
                tension: 0.4
            },

            {
                label: "Soil Moisture (%)",
                data: moistureData,
                borderColor: "#65d989",
                backgroundColor: "rgba(101,217,137,0.1)",
                borderWidth: 2,
                tension: 0.4
            }

        ]

    },

    options: {

        responsive: true,
        maintainAspectRatio: true,

        plugins: {

            legend: {
                labels: {
                    color: "#c5d2c8"
                }
            }

        },

        scales: {

            x: {
                ticks: {
                    color: "#84958a"
                },
                grid: {
                    color: "#29382d"
                }
            },

            y: {
                ticks: {
                    color: "#84958a"
                },
                grid: {
                    color: "#29382d"
                }
            }

        }

    }

});


// 11. Update Chart

function updateChart() {

    const currentTime = new Date().toLocaleTimeString();

    sensorChart.data.labels.push(currentTime);

    sensorChart.data.datasets[0].data.push(temperature);
    sensorChart.data.datasets[1].data.push(moisture);

    if (sensorChart.data.labels.length > 10) {

        sensorChart.data.labels.shift();

        sensorChart.data.datasets.forEach(dataset => {
            dataset.data.shift();
        });

    }

    sensorChart.update();

}


// 12. Generate Sensor Readings

// 12. Fetch Sensor Data from FastAPI Backend

async function generateSensorData() {

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/api/sensors"
        );

        if (!response.ok) {
            throw new Error("Backend API request failed");
        }

        const data = await response.json();

        temperature = data.temperature;
        humidity = data.humidity;
        moisture = data.soil_moisture;
        water = data.water_level;

        updateDashboard();
        updateChart();

        console.log("Backend Sensor Data:", data);

    } catch (error) {

        console.error("Backend Connection Error:", error);

    }

}

// 13. Start Dashboard

updateDashboard();

updateChart();
generateSensorData();

// Fetch first reading immediately
generateSensorData();

let monitoringInterval = setInterval(() => {
    generateSensorData();
    updateLastUpdated();
}, 3000);

console.log("AgriVision Dashboard Started Successfully!");

const navigationLinks = document.querySelectorAll(".nav-link");

navigationLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        navigationLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

console.log("Sidebar Navigation Activated!");

// LIVE MONITORING CONTROLS

const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const monitoringStatus = document.getElementById("monitoringStatus");
const lastUpdated = document.getElementById("lastUpdated");

function updateLastUpdated() {
    const now = new Date();

    lastUpdated.textContent = now.toLocaleTimeString();
}

pauseBtn.addEventListener("click", function() {
    clearInterval(monitoringInterval);

    monitoringStatus.textContent = "Monitoring is paused";
    monitoringStatus.style.color = "#f0b84b";

    pauseBtn.disabled = true;
    resumeBtn.disabled = false;
});

resumeBtn.addEventListener("click", function() {
    clearInterval(monitoringInterval);

    monitoringInterval = setInterval(() => {
        generateSensorData();
        updateLastUpdated();
    }, 3000);

    monitoringStatus.textContent = "Monitoring is active";
    monitoringStatus.style.color = "#7ce99a";

    updateLastUpdated();

    pauseBtn.disabled = false;
    resumeBtn.disabled = true;
});

// Initial button state
resumeBtn.disabled = true;

updateLastUpdated();

console.log("Live Monitoring Controls Activated!");

// AUTOMATIC SMART ALERT SYSTEM

const alertList = document.getElementById("alertList");

let previousAlertState = "";
let alertHistory = [];

function updateAlertHistory() {

    const sensors = [
        { name: "Temperature", id: "tempStatus" },
        { name: "Humidity", id: "humidityStatus" },
        { name: "Soil Moisture", id: "soilStatus" },
        { name: "Water Level", id: "waterStatus" }
    ];

    const currentAlerts = sensors.map(sensor => {

        const element = document.getElementById(sensor.id);

        if (!element) return null;

        let level = "good";

        if (element.classList.contains("critical")) {
            level = "critical";
        } else if (element.classList.contains("warning")) {
            level = "warning";
        }

        return {
            name: sensor.name,
            level: level,
            message: element.textContent.trim()
        };
    }).filter(Boolean);

    const currentState = JSON.stringify(currentAlerts);

    // Only update history when sensor status changes
    if (currentState === previousAlertState) return;

    previousAlertState = currentState;

    const problemAlerts = currentAlerts.filter(
        alert => alert.level !== "good"
    );

    if (problemAlerts.length === 0) {
        alertHistory.unshift({
            name: "All Sensors Normal",
            level: "good",
            message: "All sensors are operating normally."
        });
    } else {
        problemAlerts.forEach(alert => {
            alertHistory.unshift({
                name: alert.name + " Alert",
                level: alert.level,
                message: alert.message
            });
        });
    }

    // Keep only the latest 5 alerts
    alertHistory = alertHistory.slice(0, 5);

    // Display alerts
    alertList.innerHTML = "";

    alertHistory.forEach(alert => {

        const item = document.createElement("div");
        item.className = "alert-item";

        const dot = document.createElement("span");
        dot.className = "alert-dot " + alert.level;

        const content = document.createElement("div");

        const heading = document.createElement("strong");
        heading.textContent = alert.name;

        const message = document.createElement("p");
        message.textContent = alert.message;

        content.appendChild(heading);
        content.appendChild(message);

        item.appendChild(dot);
        item.appendChild(content);

        alertList.appendChild(item);
    });
}

// Check sensor status every 2 seconds
updateAlertHistory();
setInterval(updateAlertHistory, 2000);

console.log("Smart Alert System Activated!");

// MANUAL IRRIGATION CONTROL

const pumpOnBtn = document.getElementById("pumpOnBtn");
const pumpOffBtn = document.getElementById("pumpOffBtn");
const pumpStatus = document.getElementById("pumpStatus");

let pumpIsOn = false;

function updatePumpStatus() {

    if (pumpIsOn) {
        pumpStatus.textContent = "Pump Status: ON 🟢";
        pumpStatus.style.color = "#4bdb7b";

        pumpOnBtn.disabled = true;
        pumpOffBtn.disabled = false;

    } else {
        pumpStatus.textContent = "Pump Status: OFF 🔴";
        pumpStatus.style.color = "#f0b84b";

        pumpOnBtn.disabled = false;
        pumpOffBtn.disabled = true;
    }
}

// Turn pump ON
pumpOnBtn.addEventListener("click", function() {

    pumpIsOn = true;
    updatePumpStatus();

    console.log("Irrigation Pump: ON");
});

// Turn pump OFF
pumpOffBtn.addEventListener("click", function() {

    pumpIsOn = false;
    updatePumpStatus();

    console.log("Irrigation Pump: OFF");
});

// Initial pump status
updatePumpStatus();

console.log("Manual Irrigation Control Activated!");

// AGRIVISION AI FARMING ASSISTANT

const chatInput = document.getElementById("chatInput");
const sendChatBtn = document.getElementById("sendChatBtn");
const chatMessages = document.getElementById("chatMessages");

function addChatMessage(message, className) {

    const messageDiv = document.createElement("div");

    messageDiv.className = className;
    messageDiv.textContent = message;

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getFarmingResponse(question) {

    const q = question.toLowerCase();

    if (q.includes("soil") || q.includes("moisture")) {
        return "Maintain proper soil moisture for healthy crop growth. Check soil regularly and provide irrigation when moisture becomes low.";
    }

    else if (q.includes("water") || q.includes("irrigation")) {
        return "Irrigate your crops according to soil moisture, crop type and weather conditions. Avoid overwatering to save water.";
    }

    else if (q.includes("temperature") || q.includes("weather")) {
        return "Temperature affects crop growth. Monitor farm temperature regularly and provide suitable shade or ventilation when needed.";
    }

    else if (q.includes("humidity")) {
        return "Humidity affects plant growth and disease development. Maintain proper ventilation and monitor humidity regularly.";
    }

    else if (q.includes("crop")) {
        return "Choose crops according to your soil type, local climate, water availability and farming season.";
    }

    else if (q.includes("fertilizer") || q.includes("nutrient")) {
        return "Use fertilizers according to soil testing and crop requirements. Avoid excessive fertilizer application.";
    }

    else if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
        return "Hello! Welcome to AgriVision AI. How can I help you with smart farming today?";
    }

    else {
        return "I can help with soil moisture, irrigation, temperature, humidity, crops and fertilizers. Please ask a farming-related question.";
    }
}

function sendChatMessage() {

    const question = chatInput.value.trim();

    if (question === "") {
        return;
    }

    // Display user message
    addChatMessage(question, "user-message");

    // Get farming response
    const response = getFarmingResponse(question);

    // Display bot response
    addChatMessage(response, "bot-message");

    // Clear input
    chatInput.value = "";
}

// Send button click
sendChatBtn.addEventListener("click", sendChatMessage);

// Send message using Enter key
chatInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendChatMessage();
    }

});

console.log("AgriVision AI Assistant Activated!");
// SENSOR HISTORY - Fetch Data from Backend

async function loadSensorHistory() {

    const historyTable = document.getElementById("sensorHistoryTable");

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/api/sensors/history"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch sensor history");
        }

        const result = await response.json();

        historyTable.innerHTML = "";

        if (result.history.length === 0) {

            historyTable.innerHTML = `
                <tr>
                    <td colspan="5">No sensor records available</td>
                </tr>
            `;

            return;
        }

        const latestRecords = [...result.history].reverse();

        latestRecords.forEach(record => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${new Date(record.timestamp).toLocaleTimeString()}</td>
                <td>${record.temperature} °C</td>
                <td>${record.humidity} %</td>
                <td>${record.soil_moisture} %</td>
                <td>${record.water_level} %</td>
            `;

            historyTable.appendChild(row);

        });

    } catch (error) {

        console.error("History API Error:", error);

        historyTable.innerHTML = `
            <tr>
                <td colspan="5">Unable to load sensor history</td>
            </tr>
        `;

    }

}


// Load Sensor History

loadSensorHistory();

// Refresh history every 5 seconds

setInterval(loadSensorHistory, 5000);
// SMART ANALYTICS - Calculate Sensor Averages

async function loadSmartAnalytics() {

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/api/sensors/history"
        );

        if (!response.ok) {
            throw new Error("Analytics API request failed");
        }

        const result = await response.json();

        const records = result.history;

        if (records.length === 0) {
            return;
        }

        // Calculate Average Values

        const avgTemperature =
            records.reduce((sum, item) => sum + item.temperature, 0) / records.length;

        const avgHumidity =
            records.reduce((sum, item) => sum + item.humidity, 0) / records.length;

        const avgMoisture =
            records.reduce((sum, item) => sum + item.soil_moisture, 0) / records.length;

        const avgWater =
            records.reduce((sum, item) => sum + item.water_level, 0) / records.length;

        // Display Analytics

        document.getElementById("avgTemperature").textContent =
            avgTemperature.toFixed(1) + " °C";

        document.getElementById("avgHumidity").textContent =
            avgHumidity.toFixed(1) + " %";

        document.getElementById("avgMoisture").textContent =
            avgMoisture.toFixed(1) + " %";

        document.getElementById("avgWater").textContent =
            avgWater.toFixed(1) + " %";

    } catch (error) {

        console.error("Analytics Error:", error);

    }

}


// Load Analytics

loadSmartAnalytics();

// Refresh Analytics Every 5 Seconds

setInterval(loadSmartAnalytics, 5000);
// HISTORICAL SENSOR ANALYTICS

let temperatureHistoryChart = null;
let moistureHistoryChart = null;


// Load Historical Sensor Data

async function loadHistoricalAnalytics() {

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/api/sensors/history"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch historical data");
        }

        const result = await response.json();

        const records = result.history;

        if (records.length === 0) {
            return;
        }

        // Get latest 20 readings

        const latestRecords = records.slice(-20);

        const labels = latestRecords.map(record =>
            new Date(record.timestamp).toLocaleTimeString()
        );

        // Temperature Data

        const temperatures = latestRecords.map(record =>
            record.temperature
        );

        // Humidity Data

        const humidities = latestRecords.map(record =>
            record.humidity
        );

        // Soil Moisture Data

        const moistureValues = latestRecords.map(record =>
            record.soil_moisture
        );


        // Temperature Chart

        const temperatureCanvas =
            document.getElementById("temperatureHistoryChart");

        if (!temperatureCanvas) return;

        if (!temperatureHistoryChart) {

            temperatureHistoryChart = new Chart(
                temperatureCanvas,
                {
                    type: "line",

                    data: {
                        labels: labels,

                        datasets: [{
                            label: "Temperature (°C)",
                            data: temperatures,
                            borderColor: "#54c98b",
                            backgroundColor: "rgba(84, 201, 139, 0.15)",
                            fill: true,
                            tension: 0.4
                        }]
                    },

                    options: {
                        responsive: true,
                        maintainAspectRatio: false
                    }
                }
            );

        } else {

            temperatureHistoryChart.data.labels = labels;
            temperatureHistoryChart.data.datasets[0].data = temperatures;
            temperatureHistoryChart.update();

        }


        // Humidity & Soil Moisture Chart

        const moistureCanvas =
            document.getElementById("moistureHistoryChart");

        if (!moistureCanvas) return;

        if (!moistureHistoryChart) {

            moistureHistoryChart = new Chart(
                moistureCanvas,
                {
                    type: "line",

                    data: {
                        labels: labels,

                        datasets: [
                            {
                                label: "Humidity (%)",
                                data: humidities,
                                borderColor: "#60a5fa",
                                tension: 0.4
                            },
                            {
                                label: "Soil Moisture (%)",
                                data: moistureValues,
                                borderColor: "#f0b84b",
                                tension: 0.4
                            }
                        ]
                    },

                    options: {
                        responsive: true,
                        maintainAspectRatio: false
                    }
                }
            );

        } else {

            moistureHistoryChart.data.labels = labels;
            moistureHistoryChart.data.datasets[0].data = humidities;
            moistureHistoryChart.data.datasets[1].data = moistureValues;
            moistureHistoryChart.update();

        }

    } catch (error) {

        console.error("Historical Analytics Error:", error);

    }

}


// Start Historical Analytics

loadHistoricalAnalytics();

setInterval(loadHistoricalAnalytics, 5000);