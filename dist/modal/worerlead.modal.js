import mongoose from "mongoose";
export const connectToDatabase = async () => {
    let dev = "mongodb://localhost:27017/safehandnewbackend25";
    try {
        await mongoose.connect(dev);
        console.log("Connected to MongoDB");
    }
    catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
};
const workerlead = new mongoose.Schema({}, { strict: false });
const WorkerLead = mongoose.model("workerleads", workerlead);
export default WorkerLead;
//# sourceMappingURL=worerlead.modal.js.map