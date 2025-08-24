import express from "express";
import apiRoutes from "./api.js";
import dotenv from "dotenv";
import User from "../models/User.js";
import DataTableHelper from "../utils/datatable/datatable.js";
dotenv.config();

const router = express.Router();

router.use("/api/v1", apiRoutes);

router.use("/table", (req, res) => {
  res.render("user");
});

router.use("/get", async (req, res) => {
  const searchableColumns = ["name", "email"];

//   console.log('Fetching datatable data with params:', req.query);

  const result = await DataTableHelper.process(User, req, searchableColumns);

  res.json(result);
});

export default router;
