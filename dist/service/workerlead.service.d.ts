import workerRepo from '../repo/workerlead.repo.js';
import type { workerleaddata } from '../repo/workerlead.repo.js';
declare class workerService1 {
    private workerrepo;
    constructor(workerrepo: workerRepo);
    createworker(data: workerleaddata): Promise<workerleaddata | undefined>;
    getworker(): Promise<(import("mongoose").Document<unknown, {}, import("../modal/worerlead.modal.js").IWorkerLead, {}, import("mongoose").DefaultSchemaOptions> & import("../modal/worerlead.modal.js").IWorkerLead & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    updateWorker(_id: string, data: Partial<workerleaddata>): Promise<(import("mongoose").Document<unknown, {}, import("../modal/worerlead.modal.js").IWorkerLead, {}, import("mongoose").DefaultSchemaOptions> & import("../modal/worerlead.modal.js").IWorkerLead & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    deleteWorker(_id: string): Promise<(import("mongoose").Document<unknown, {}, import("../modal/worerlead.modal.js").IWorkerLead, {}, import("mongoose").DefaultSchemaOptions> & import("../modal/worerlead.modal.js").IWorkerLead & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
export default workerService1;
//# sourceMappingURL=workerlead.service.d.ts.map