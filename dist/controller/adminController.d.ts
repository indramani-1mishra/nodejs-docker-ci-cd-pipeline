import type { Request, Response } from "express";
declare global {
    namespace Express {
        interface Request {
            user?: {
                role?: string;
                id?: string;
            };
        }
    }
}
export declare const showleadbyrole: (req: Request, res: Response) => Promise<void>;
//# sourceMappingURL=adminController.d.ts.map