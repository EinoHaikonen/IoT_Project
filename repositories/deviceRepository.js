import { ObjectId } from "mongodb";
import { db } from "../lib/mongo.js";

export const addDevice = async (device) => {
  try {
    const devices = db.collection("devices");
    const result = await devices.insertOne({
      timestamp: new Date(),
      data: { ...device },
    });
    return result;
  } catch (error) {
    throw error;
  }
};

export const deviceData = async (data) => {
  const devices = db.collection("devices");
  const exists = await devices.findOne({ _id: new ObjectId(data.deviceID) });
  if (exists == null) {
    return null;
  }
  const telemetry = db.collection("telemetry");
  const result = await telemetry
    .find({ "data.deviceID": data.deviceID })
    .toArray();
  return result;
};

export const allDevices = async () => {
  try {
    const devices = db.collection("devices");
    const result = await devices.find({}).toArray();
    return result;
  } catch (error) {
    throw error;
  }
};
