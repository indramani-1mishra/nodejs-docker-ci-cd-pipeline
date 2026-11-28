import WorkerLead from "../modal/worerlead.modal.js";
import ADMIN from "../modal/adminmodal.js";
import { Types } from "mongoose";
export const showleadbyrole = async (req, res) => {
    try {
        const role = req.user?.role || req.params?.role;
        const userIdParam = req.user?.id || req.params?.id;
        const userId = Array.isArray(userIdParam) ? userIdParam[0] : userIdParam;
        const statusParam = req.params.status;
        const status = Array.isArray(statusParam)
            ? statusParam[0]
            : statusParam;
        // Assuming status is sent in the request body
        if (!role || !userId) {
            res.status(400).json({ error: "User role or ID is missing" });
            return;
        }
        const statusforstaff = [
            "READY_TO_WORK",
            "verified",
            "jrLabel",
            "NOT_RELEVANT",
        ];
        const statusforjrStaff = [
            "APPLIED",
            "READY_TO_WORK",
            "verified",
            "stafflabel",
            "Applied",
        ];
        const statusforhr = [
            "NOT_RELEVANT",
            "stafflabel",
            "APPLIED",
            "jrLabel",
        ];
        const hr = await ADMIN.findById(userId);
        if (!hr) {
            res.status(404).json({ error: "HR not found" });
            return;
        }
        let understaff = [];
        if (role === "hr") {
            understaff = hr.underStaff.map((id) => new Types.ObjectId(id));
        }
        console.log("unserstaff:", understaff);
        const match = {};
        let group = {};
        if (role === "admin") {
            // Admin can see everything
        }
        if (role === "staff") {
            match.assignedHr = new Types.ObjectId(userId);
            if (status && !statusforstaff.includes(status)) {
                match.status = status;
            }
            else {
                match.status = {
                    $nin: statusforstaff
                };
            }
        }
        if (role === "jrstaff") {
            if (status && !statusforjrStaff.includes(status)) {
                match.status = status;
            }
            else {
                match.status = {
                    $nin: statusforjrStaff
                };
            }
        }
        if (role === "hr") {
            match.assignedHr = {
                $in: understaff ?? []
            };
            group = {
                _id: "$status", // ✅ field reference needs $ prefix
                totallead: { $sum: 1 } // ✅ number 1, not string "1"
            };
            if (status && !statusforhr.includes(status)) {
                match.status = status;
            }
            else {
                match.status = {
                    $nin: statusforhr
                };
            }
        }
        console.log(match);
        group =
            role === "hr"
                ? {
                    _id: {
                        status: "$status",
                        assignedHr: "$assignedHr",
                    },
                    totallead: { $sum: 1 },
                }
                : {
                    _id: "$status",
                    totallead: { $sum: 1 },
                };
        const leads = await WorkerLead.aggregate([
            {
                $match: match // ✅ standalone stage object
            },
            {
                $group: group
            }
        ]);
        console.log(leads);
        const leadCount = leads.length;
        res.status(200).json({ leads, leadCount });
    }
    catch (error) {
        console.error("Error adding under staff:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};
//# sourceMappingURL=adminController.js.map