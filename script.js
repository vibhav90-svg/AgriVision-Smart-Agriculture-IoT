
// ======================================
// AgriVision - Smart Agriculture IoT
// Live Backend Connected Version
// ======================================

// 1. Render Backend URL

const API_URL = "https://agrivision-smart-agriculture-iot.onrender.com";

// 2. Initial Sensor Values

let temperature = 28.5;
let humidity = 65;
let moisture = 72;
let water = 80;

// 3. Get HTML Elements

const tempElement = document.getElementById("temperature");
const humidityElement = document.getElementById("humidity");
const moistureElement = document.getElementById("moisture");
const waterElement = document.getElementById("water");

const irrigationStatus = document.getElementById("irrigationStatus");

// 4. Common Status Updater

function setStatus(element, message, type) {
    if (!element) return;

    element.textContent = message;
    element.className = type;
}

// 5. Update System Status

function updateSystemStatus() {

    const tempStatus = document.getElementById("tempStatus");
    const humidityStatus = document.getElementById("humidityStatus");
    const soilStatus = document.getElementById("soilStatus");
    const waterStatus = document.getElementById("waterStatus");

    if (temperature > 35) {
        setStatus(tempStatus, "Critical", "critical");
    } else if (temperature > 32) {
        setStatus(tempStatus, "Warning", "warning");
    } else {
        setStatus(tempStatus, "Normal", "good");
    }

    if (humidity < 30 || humidity > 85) {
        setStatus(humidityStatus, "Critical", "critical");
    } else if (humidity < 40 || humidity > 75) {
        setStatus(humidityStatus, "Warning", "warning");
    } else {
        setStatus(humidityStatus, "Good", "good");
    }

    if (moisture < 30) {
        setStatus(soilStatus, "Critical", "critical");
    } else if (moisture < 45) {
        setStatus(soilStatus, "Warning", "warning");
    } else {
        setStatus(soilStatus, "Healthy", "good");
    }

    if (water < 20) {
        setStatus(waterStatus, "Critical", "critical");
    } else if (water < 40) {
        setStatus(waterStatus, "Low", "warning");
    } else {
        setStatus(waterStatus, "Available", "good");
    }
}

// 6. Update Sensor Card Labels

function updateCardLabels() {

    const tempCard = document.getElementById("tempCardStatus");
    const humidityCard = document.getElementById("humidityCardStatus");
    const soilCard = document.getElementById("soilCardStatus");
    const waterCard = document.getElementById("waterCardStatus");

    if (temperature > 35) {
        setStatus(tempCard, "● High temperature", "critical");
    } else if (temperature > 32) {
        setStatus(tempCard, "● Temperature warning", "warning");
    } else {
        setStatus(tempCard, "● Normal condition", "good");
    }

    if (humidity < 30 || humidity > 85) {
        setStatus(humidityCard, "● Critical humidity", "critical");
    } else if (humidity < 40 || humidity > 75) {
        setStatus(humidityCard, "● Humidity warning", "warning");
    } else {
        setStatus(humidityCard, "● Good condition", "good");
    }

    if (moisture < 30) {
        setStatus(soilCard, "● Soil is dry", "critical");
    } else if (moisture < 45) {
        setStatus(soilCard, "● Low soil moisture", "warning");
    } else {
        setStatus(soilCard, "● Healthy soil", "good");
    }

    if (water < 20) {
        setStatus(waterCard, "● Critical water level", "critical");
    } else if (water < 40) {
        setStatus(waterCard, "● Low water level", "warning");
    } else {
        setStatus(waterCard, "● Sufficient water", "good");
    }
}

// 7. Update AI Insight

function updateAIInsight() {

    const insight = document.getElementById("aiInsight");

    if (!insight) return;

    if (moisture < 30) {
        insight.textContent =
            "Soil moisture is critically low. Irrigation is recommended immediately.";
    } else if (temperature > 35) {
        insight.textContent =
            "High temperature detected. Monitor crop conditions and soil moisture.";
    } else if (water < 20) {
        insight.textContent =
            "Water supply is critically low. Check the water storage tank.";
    } else if (moisture < 45) {
        insight.textContent =
            "Soil moisture is decreasing. Monitor irrigation requirements.";
    } else {
        insight.textContent =
            "Your farm conditions are currently suitable for healthy crop growth.";
    }
}

// 8. Smart Irrigation Recommendation

function updateIrrigation() {

    if (!irrigationStatus) return;

    if (moisture < 30) {

        irrigationStatus.textContent =
            "⚠️ Critical! Soil is very dry. Immediate irrigation is recommended.";

        irrigationStatus.style.background = "#49251f";
        irrigationStatus.style.color = "#ff9c83";

    } else if (moisture < 45) {

        irrigationStatus.textContent =
            "💧 Warning! Soil moisture is decreasing. Prepare irrigation.";

        irrigationStatus.style.background = "#42351d";
        irrigationStatus.style.color = "#f5cf75";

    } else {

        irrigationStatus.textContent =
            "🌱 Soil moisture is healthy. Irrigation is not required.";

        irrigationStatus.style.background = "#203a29";
        irrigationStatus.style.color = "#83e69c";
    }
}

// 9. Update Dashboard

function updateDashboard() {

    if (tempElement) tempElement.textContent = temperature + "°C";
    if (humidityElement) humidityElement.textContent = humidity + "%";
    if (moistureElement) moistureElement.textContent = moisture + "%";
    if (waterElement) waterElement.textContent = water + "%";

    updateSystemStatus();
    updateCardLabels();
    updateAIInsight();
    updateIrrigation();
}

// 10. Chart Initial Data

let timeLabels = [];
let temperatureData = [];
let moistureData = [];

for (let i = 0; i < 7; i++) {

    timeLabels.push("Reading " + (i + 1));
    temperatureData.push(26 + Math.random() * 6);
    moistureData.push(40 + Math.random() * 40);
}

// 11. Create Live Chart

const chartCanvas = document.getElementById("sensorChart");

let sensorChart = null;

if (chartCanvas) {

    sensorChart = new Chart(chartCanvas, {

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
                    ticks: { color: "#84958a" },
                    grid: { color: "#29382d" }
                },
                y: {
                    ticks: { color: "#84958a" },
                    grid: { color: "#29382d" }
                }
            }
        }
    });
}

// 12. Update Live Chart

function updateChart() {

    if (!sensorChart) return;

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

// 13. Fetch Sensor Data from Render Backend

async function generateSensorData() {

    try {

        const response = await fetch(`${API_URL}/api/sensors`);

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
        updateLastUpdated();

        console.log("Live Backend Sensor Data:", data);

    } catch (error) {

        console.error("Backend Connection Error:", error);
    }
}

// 14. Start Dashboard

updateDashboard();
generateSensorData();

let monitoringInterval = setInterval(() => {
    generateSensorData();
}, 3000);

console.log("AgriVision Dashboard Started Successfully!");

// 15. Sidebar Navigation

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

// 16. Live Monitoring Controls

const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const monitoringStatus = document.getElementById("monitoringStatus");
const lastUpdated = document.getElementById("lastUpdated");

function updateLastUpdated() {

    if (!lastUpdated) return;

    lastUpdated.textContent = new Date().toLocaleTimeString();
}

if (pauseBtn && resumeBtn) {

    pauseBtn.addEventListener("click", function() {

        clearInterval(monitoringInterval);

        monitoringStatus.textContent = "Monitoring is paused";
        monitoringStatus.style.color = "#f0b84b";

        pauseBtn.disabled = true;
        resumeBtn.disabled = false;
    });

    resumeBtn.addEventListener("click", function() {

        clearInterval(monitoringInterval);

        generateSensorData();

        monitoringInterval = setInterval(() => {
            generateSensorData();
        }, 3000);

        monitoringStatus.textContent = "Monitoring is active";
        monitoringStatus.style.color = "#7ce99a";

        updateLastUpdated();

        pauseBtn.disabled = false;
        resumeBtn.disabled = true;
    });

    resumeBtn.disabled = true;
}

updateLastUpdated();

console.log("Live Monitoring Controls Activated!");

// 17. Automatic Smart Alert System

const alertList = document.getElementById("alertList");

let previousAlertState = "";
let alertHistory = [];

function updateAlertHistory() {

    if (!alertList) return;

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

    alertHistory = alertHistory.slice(0, 5);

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

updateAlertHistory();
setInterval(updateAlertHistory, 2000);

console.log("Smart Alert System Activated!");

// 18. Manual Irrigation Control

const pumpOnBtn = document.getElementById("pumpOnBtn");
const pumpOffBtn = document.getElementById("pumpOffBtn");
const pumpStatus = document.getElementById("pumpStatus");

let pumpIsOn = false;

function updatePumpStatus() {

    if (!pumpStatus || !pumpOnBtn || !pumpOffBtn) return;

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

if (pumpOnBtn && pumpOffBtn) {

    pumpOnBtn.addEventListener("click", function() {

        pumpIsOn = true;
        updatePumpStatus();

        console.log("Irrigation Pump: ON (UI Simulation)");
    });

    pumpOffBtn.addEventListener("click", function() {

        pumpIsOn = false;
        updatePumpStatus();

        console.log("Irrigation Pump: OFF (UI Simulation)");
    });

    updatePumpStatus();
}

console.log("Manual Irrigation Control Activated!");

// 19. AgriVision AI Farming Assistant

const chatInput = document.getElementById("chatInput");
const sendChatBtn = document.getElementById("sendChatBtn");
const chatMessages = document.getElementById("chatMessages");

function addChatMessage(message, className) {

    if (!chatMessages) return;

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

    } else if (q.includes("water") || q.includes("irrigation")) {

        return "Irrigate your crops according to soil moisture, crop type and weather conditions. Avoid overwatering to save water.";

    } else if (q.includes("temperature") || q.includes("weather")) {

        return "Temperature affects crop growth. Monitor farm temperature regularly and provide suitable shade or ventilation when needed.";

    } else if (q.includes("humidity")) {

        return "Humidity affects plant growth and disease development. Maintain proper ventilation and monitor humidity regularly.";

    } else if (q.includes("crop")) {

        return "Choose crops according to your soil type, local climate, water availability and farming season.";

    } else if (q.includes("fertilizer") || q.includes("nutrient")) {

        return "Use fertilizers according to soil testing and crop requirements. Avoid excessive fertilizer application.";

    } else if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {

        return "Hello! Welcome to AgriVision AI. How can I help you with smart farming today?";

    } else {

        return "I can help with soil moisture, irrigation, temperature, humidity, crops and fertilizers. Please ask a farming-related question.";
    }
}

function sendChatMessage() {

    if (!chatInput) return;

    const question = chatInput.value.trim();

    if (question === "") return;

    addChatMessage(question, "user-message");

    const response = getFarmingResponse(question);

    addChatMessage(response, "bot-message");

    chatInput.value = "";
}

if (sendChatBtn && chatInput) {

    sendChatBtn.addEventListener("click", sendChatMessage);

    chatInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            sendChatMessage();
        }
    });
}

console.log("AgriVision AI Assistant Activated!");

// 20. Sensor History - Render Backend API

async function loadSensorHistory() {

    const historyTable = document.getElementById("sensorHistoryTable");

    if (!historyTable) return;

    try {

        const response = await fetch(`${API_URL}/api/sensors/history`);

        if (!response.ok) {
            throw new Error("Unable to fetch sensor history");
        }

        const result = await response.json();

        historyTable.innerHTML = "";

        if (!result.history || result.history.length === 0) {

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

            const timeCell = document.createElement("td");
            timeCell.textContent = new Date(record.timestamp).toLocaleTimeString();

            const tempCell = document.createElement("td");
            tempCell.textContent = record.temperature + " °C";

            const humidityCell = document.createElement("td");
            humidityCell.textContent = record.humidity + " %";

            const moistureCell = document.createElement("td");
            moistureCell.textContent = record.soil_moisture + " %";

            const waterCell = document.createElement("td");
            waterCell.textContent = record.water_level + " %";

            row.appendChild(timeCell);
            row.appendChild(tempCell);
            row.appendChild(humidityCell);
            row.appendChild(moistureCell);
            row.appendChild(waterCell);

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

loadSensorHistory();
setInterval(loadSensorHistory, 5000);

// 21. Smart Analytics - Calculate Sensor Averages

async function loadSmartAnalytics() {

    try {

        const response = await fetch(`${API_URL}/api/sensors/history`);

        if (!response.ok) {
            throw new Error("Analytics API request failed");
        }

        const result = await response.json();
        const records = result.history;

        if (!records || records.length === 0) return;

        const avgTemperature =
            records.reduce((sum, item) => sum + item.temperature, 0) / records.length;

        const avgHumidity =
            records.reduce((sum, item) => sum + item.humidity, 0) / records.length;

        const avgMoisture =
            records.reduce((sum, item) => sum + item.soil_moisture, 0) / records.length;

        const avgWater =
            records.reduce((sum, item) => sum + item.water_level, 0) / records.length;

        const avgTempElement = document.getElementById("avgTemperature");
        const avgHumidityElement = document.getElementById("avgHumidity");
        const avgMoistureElement = document.getElementById("avgMoisture");
        const avgWaterElement = document.getElementById("avgWater");

        if (avgTempElement) {
            avgTempElement.textContent = avgTemperature.toFixed(1) + " °C";
        }

        if (avgHumidityElement) {
            avgHumidityElement.textContent = avgHumidity.toFixed(1) + " %";
        }

        if (avgMoistureElement) {
            avgMoistureElement.textContent = avgMoisture.toFixed(1) + " %";
        }

        if (avgWaterElement) {
            avgWaterElement.textContent = avgWater.toFixed(1) + " %";
        }

    } catch (error) {

        console.error("Analytics Error:", error);
    }
}

loadSmartAnalytics();
setInterval(loadSmartAnalytics, 5000);

// 22. Historical Sensor Analytics

let temperatureHistoryChart = null;
let moistureHistoryChart = null;

async function loadHistoricalAnalytics() {

    try {

        const response = await fetch(`${API_URL}/api/sensors/history`);

        if (!response.ok) {
            throw new Error("Unable to fetch historical data");
        }

        const result = await response.json();
        const records = result.history;

        if (!records || records.length === 0) return;

        const latestRecords = records.slice(-20);

        const labels = latestRecords.map(record =>
            new Date(record.timestamp).toLocaleTimeString()
        );

        const temperatures = latestRecords.map(record =>
            record.temperature
        );

        const humidities = latestRecords.map(record =>
            record.humidity
        );

        const moistureValues = latestRecords.map(record =>
            record.soil_moisture
        );

        // Temperature History Chart

        const temperatureCanvas =
            document.getElementById("temperatureHistoryChart");

        if (temperatureCanvas) {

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
        }

        // Humidity and Soil Moisture Chart

        const moistureCanvas =
            document.getElementById("moistureHistoryChart");

        if (moistureCanvas) {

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
        }

    } catch (error) {

        console.error("Historical Analytics Error:", error);
    }
}

loadHistoricalAnalytics();
setInterval(loadHistoricalAnalytics, 5000);

console.log("AgriVision Live Backend Integration Activated!");
