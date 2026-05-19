import {
  addDevice,
  deviceData,
  allDevices,
} from "../repositories/deviceRepository.js";

export const newDevice = async (req, res) => {
  try {
    const result = await addDevice(req.body);
    if (result == null) {
      return res.status(400).json({ ok: false });
    }
    return res.status(201).json({
      ok: true,
      deviceID: result.insertedId,
    });
  } catch (error) {
    return res.status(500).json(error);
  }
};

export const getDeviceTelemetry = async (req, res) => {
  try {
    const result = await deviceData(req.body);
    if (result == null) {
      return res.status(404).json({ ok: false });
    }
    const telemetry = result.map((item) => ({
      ...(item.data || {}),
    }));
    return res.status(200).json({
      ok: true,
      telemetry: telemetry,
    });
  } catch (error) {
    return res.status(500).json(error);
  }
};

export const getDevices = async (req, res) => {
  try {
    const result = await allDevices();
    if (result == null) {
      return res.status(400).json({ ok: false });
    }
    const devices = result.map((item) => ({
      deviceID: item._id.toString(),
      ...(item.data || {}),
      connected: item.timestamp,
    }));
    return res.status(200).json({
      ok: true,
      allDevicesAPI: devices,
    });
  } catch (error) {
    return res.status(500).json(error);
  }
};
