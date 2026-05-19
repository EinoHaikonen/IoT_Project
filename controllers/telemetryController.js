import {
  sendTelemetry,
  allTelemetry,
} from "../repositories/telemetryRepository.js";

export const httpTelemetry = async (req, res) => {
  try {
    const result = await sendTelemetry(req.body);
    if (result == null) {
      return res.status(404).json({ ok: false });
    }
    return res.status(201).json({ ok: true });
  } catch (error) {
    return res.status(500).json(error);
  }
};

export const mqttTelemetry = async (data) => {
  try {
    const result = await sendTelemetry(data);
    if (result == null) {
      console.log("FALSE");
    } else {
      console.log("SAVED");
    }
  } catch (error) {
    console.log("MQTT ERROR");
  }
};

export const getData = async (req, res) => {
  try {
    const result = await allTelemetry();
    if (result == null) {
      return res.status(404).json({ ok: false });
    }
    const deviceTelemetry = result.map((item) => ({
      deviceData: item.device,
      ...(item.data || {}),
      recorded: item.timestamp,
    }));
    return res.status(200).json({
      ok: true,
      allTelemetryAPI: deviceTelemetry,
    });
  } catch (error) {
    return res.status(500).json(error);
  }
};
