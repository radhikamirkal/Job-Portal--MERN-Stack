import express from "express";
import isAuthenticated from "../middlewear/isAuthenticaed.js";
import { getCompany, getCompanyId, registerCompany, updateCompany } from "../controller/company.controller.js";


const router = express.Router();

router.route("/register").post(isAuthenticated, registerCompany);
router.route("/get").get(isAuthenticated, getCompany);
router.route("/get/:id").get(isAuthenticated, getCompanyId)
router.route("/update/:id").put(isAuthenticated, updateCompany);

export default router;