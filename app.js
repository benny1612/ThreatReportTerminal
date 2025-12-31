import { config } from "dotenv";

import express from "express";

import reportRouts from "./routes/reportR.js";
import {connect} from "./db.js"
config()
const app = express();
app.use(express.json());
connect()

const port = process.env.PORT
app.get("/health", (req, res) => {
  res.json({ ok: true });
});
app.use("/reports", reportRouts);


app.listen(port, () => {
  console.log(`server runing on http://localhost:${port}`);
});
