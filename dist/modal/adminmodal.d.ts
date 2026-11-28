import mongoose from "mongoose";
import { Types } from "mongoose";
export interface IAdmin {
    _id?: Types.ObjectId;
    name: string;
    phone: string;
    email: string;
    role: "admin" | "hr" | "staff" | "jrstaff";
    permissions: Types.ObjectId | null;
    underStaff: Types.ObjectId[];
    underJrStaff: Types.ObjectId[];
    isActive: boolean;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    otp?: string | null;
    otpExpires?: Date | null;
    lastOtpSentAt?: Date | null;
    loginAttempts: number;
    lockUntil?: Date | null;
    lastLogin?: Date | null;
    refreshToken?: string | null;
    createdBy: Types.ObjectId | null;
    updatedBy: Types.ObjectId | null;
    image?: string | null;
    accountStatus: "pending" | "active" | "deactivated";
    createdAt?: Date;
    updatedAt?: Date;
}
declare const ADMIN: mongoose.Model<IAdmin, {}, {}, {}, mongoose.Document<unknown, {}, IAdmin, {}, mongoose.DefaultSchemaOptions> & IAdmin & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IAdmin>;
export default ADMIN;
//# sourceMappingURL=adminmodal.d.ts.map