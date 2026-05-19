import { db } from "../lib/mongo.js";
import { ObjectId } from "mongodb";

export const sendTelemetry = async (data) => {
  try {
    console.log(data);
    const devices = db.collection("devices");

    const exists = await devices.findOne({ _id: new ObjectId(data.deviceID) });
    if (exists == null) {
      return null;
    }
    const telemetry = db.collection("telemetry");
    const result = await telemetry.insertOne({
      timestamp: new Date(),
      data: { ...data },
    });
    return result;
  } catch (error) {
    throw error;
  }
};

export const allTelemetry = async () => {
  try {
    const telemetry = db.collection("telemetry");
    const result = await telemetry.find({}).toArray();
    return result;
  } catch (error) {
    throw error;
  }
};
