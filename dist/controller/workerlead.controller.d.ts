import workerService1 from "../service/workerlead.service.js";
import type { Request, Response } from "express";
declare class WorkerLeadController {
    private workerservice;
    constructor(workerservice: workerService1);
    createWorker: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    getWorker: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    updateWorker: (req: Request<{
        id: string;
    }>, res: Response) => Promise<Response<any, Record<string, any>>>;
    deleteWorker: (req: Request<{
        id: string;
    }>, res: Response) => Promise<Response<any, Record<string, any>>>;
}
declare const workercontroller: WorkerLeadController;
export default workercontroller;
//# sourceMappingURL=workerlead.controller.d.ts.map