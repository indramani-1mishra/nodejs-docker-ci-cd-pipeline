import mongoose from "mongoose";
export declare const connectToDatabase: () => Promise<void>;
export interface IWorkerLead {
    name?: string;
    phone?: string;
}
declare const WorkerLead: mongoose.Model<IWorkerLead, {}, {}, {}, mongoose.Document<unknown, {}, IWorkerLead, {}, mongoose.DefaultSchemaOptions> & IWorkerLead & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IWorkerLead>;
export default WorkerLead;
//# sourceMappingURL=worerlead.modal.d.ts.map