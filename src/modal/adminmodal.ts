import connectToDatabase from "./worerlead.modal.js";
import mongoose from "mongoose";

import { Types } from "mongoose";

export interface IAdmin {
    _id?: Types.ObjectId;

    // Basic Info
    name: string;
    phone: string;
    email: string;

    // Role
    role: "admin" | "hr" | "staff" | "jrstaff";

    permissions: Types.ObjectId | null;

    underStaff: Types.ObjectId[];
    underJrStaff: Types.ObjectId[];

    // Account Status
    isActive: boolean;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;

    // OTP
    otp?: string | null;
    otpExpires?: Date | null;
    lastOtpSentAt?: Date | null;

    // Login Security
    loginAttempts: number;
    lockUntil?: Date | null;
    lastLogin?: Date | null;

    // Tokens
    refreshToken?: string | null;

    // Tracking
    createdBy: Types.ObjectId | null;
    updatedBy: Types.ObjectId | null;

    // Profile
    image?: string | null;

    accountStatus: "pending" | "active" | "deactivated";

    // Timestamps
    createdAt?: Date;
    updatedAt?: Date;
}
const workerlead = new mongoose.Schema<IAdmin>(
  {},
  { strict: false }
);

const ADMIN = mongoose.model<IAdmin>(
  "admins",
  workerlead
);


export default ADMIN;


