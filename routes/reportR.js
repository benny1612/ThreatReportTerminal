import express from "express";
import { confirmReport, createReport, deleteReport, getAllReports, getHighThreatReports } from "../DAL/reports.js";

const router = express.Router();
router.post("/",createReport);
router.get("/",getAllReports)
router.get("/high",getHighThreatReports)
router.put("/:id/confirm",confirmReport)
router.delete("/:id",deleteReport)




export default router;
