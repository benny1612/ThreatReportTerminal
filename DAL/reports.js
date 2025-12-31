
import { ObjectId } from "mongodb";
import { getDB } from "../db.js";


export const createReport = async (req, res) => {
  try {
    const { fieldCode, location, threatLevel, description ,timestamp=new Date()} = req.body;

    if (!fieldCode || !location || threatLevel === undefined || !description) {
      return res.status(400).json({ error: "Missing fields" });
    }
     if (typeof fieldCode !== 'string') {
      return res.status(400).json({ error: "fieldcode != string" });
    }

    if (typeof location !== 'string') {
      return res.status(400).json({ error: "location != string" });
    }

    if (typeof threatLevel !== 'number') {
      return res.status(400).json({ error: "threatLevel != number" });
    }
    if(threatLevel >= 1  && threatLevel >= 6 ){
      return res.status(400).json({error:"threatLevel must be betwwen 1 and 5! "})
    }

    if (typeof description !== 'string') {
      return res.status(400).json({ error: "description != string" });
    }

    const newReport = {
      fieldCode,
      location,
      threatLevel,
      description,
      confirmed: false,
      timestamp:new Date(),
    };

    const result = await getDB()
      .collection("intel_reports")
      .insertOne(newReport);

    return res.status(201).json({ id: result.insertedId });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



export const getAllReports = async (req, res) => {
  try {
    console.log(req)
    const reports = await getDB()
      .collection("intel_reports")
      .find({})
      .toArray();

    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const getHighThreatReports = async (req, res) => {
  try {
    const reports = await getDB()
      .collection("intel_reports")
      .find({ threatLevel: { $gte: 4 } })
      .toArray();

    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const confirmReport = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("id",id)

    const result = await getDB()
      .collection("intel_reports")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: { confirmed: true } }
      );
    if (!result.value) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.json(result.value);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


export const deleteReport = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await getDB()
      .collection("intel_reports")
      .deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.json({ message: "Report deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: "Invalid report ID " });
  }
};
