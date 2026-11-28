import connectToDatabase from "./worerlead.modal.js";
import mongoose from "mongoose";
import { Types } from "mongoose";
const workerlead = new mongoose.Schema({}, { strict: false });
const ADMIN = mongoose.model("admins", workerlead);
export default ADMIN;
//# sourceMappingURL=adminmodal.js.map