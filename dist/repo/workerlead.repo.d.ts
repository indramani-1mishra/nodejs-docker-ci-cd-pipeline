import type { Model } from "mongoose";
import type { IWorkerLead } from '../modal/worerlead.modal.js';
export interface workerleaddata {
    name: string;
    phone: string;
}
declare class workerRepo {
    private workerlead;
    constructor(workerlead: Model<IWorkerLead>);
    createLead(data: workerleaddata): Promise<workerleaddata | undefined>;
    getLead(): Promise<(import("mongoose").Document<unknown, {}, IWorkerLead, {}, import("mongoose").DefaultSchemaOptions> & IWorkerLead & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    updatelead(_id: string, data: Partial<workerleaddata>): Promise<(import("mongoose").Document<unknown, {}, IWorkerLead, {}, import("mongoose").DefaultSchemaOptions> & IWorkerLead & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    DeleteWorkerLead(_id: string): Promise<(import("mongoose").Document<unknown, {}, IWorkerLead, {}, import("mongoose").DefaultSchemaOptions> & IWorkerLead & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
export default workerRepo;
//# sourceMappingURL=workerlead.repo.d.ts.map