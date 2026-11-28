import mongoose from "mongoose";

export const connectToDatabase = async () => {
 let dev="mongodb://localhost:27017/safehandnewbackend25";
  try {
    await mongoose.connect(dev);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};
export interface IWorkerLead {
  name?: string;
  phone?:string;
 
}

const workerlead = new mongoose.Schema<IWorkerLead>(
  {},
  { strict: false }
);

const WorkerLead = mongoose.model<IWorkerLead>(
  "workerleads",
  workerlead
);

export default WorkerLead;