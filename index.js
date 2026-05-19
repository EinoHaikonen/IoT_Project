import * as deviceController from "./controllers/deviceController.js";
import * as telemetryController from "./controllers/telemetryController.js";
import * as mongoDB from "./lib/mongo.js";
import mqtt from "mqtt";

import express from "express";
const app = express();
app.use(express.json());

const PORT = 3000;

const client = mqtt.connect("mqtt://localhost:1883");

client.on("connect", () => {
  console.log("OK -- CONNECTED TO MOSQUITTO BROKER");
  client.subscribe("IoT");
  console.log("OK -- SUBSCRIPING TOPIC IoT");
});

client.on("message", (topic, message) => {
  const data = JSON.parse(message);
  telemetryController.mqttTelemetry(data);
});

app.post("/registerDevice", deviceController.newDevice);
app.post("/sendTelemetry", telemetryController.httpTelemetry);

app.get("/allDevices", deviceController.getDevices);
app.get("/deviceTelemetry", deviceController.getDeviceTelemetry);
app.get("/allTelemetry", telemetryController.getData);

async function start_server() {
  await mongoDB.run();
  app.listen(PORT, () => {
    console.log("OK -- IoT PATFORM IS RUNNING");
  });
}

start_server();
