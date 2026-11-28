import workerlead from "../modal/worerlead.modal.js";
import type { workerleaddata } from "../repo/workerlead.repo.js";
import workerRepo from "../repo/workerlead.repo.js";
import workerService1 from "../service/workerlead.service.js";

import type { Request, Response } from "express";

class WorkerLeadController {
  private workerservice: workerService1;

  constructor(workerservice: workerService1) {
    this.workerservice = workerservice;
  }

  // Create worker
  createWorker = async (req: Request, res: Response) => {
    try {
      const { name, phone }: workerleaddata = req.body;

      if (!name || name.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "Name is required"
        });
      }

      if (!phone || phone.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "Phone number is required"
        });
      }

      const response = await this.workerservice.createworker({
        name,
        phone
      });

      return res.status(201).json({
        success: true,
        message: "Worker lead successfully created",
        response
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong";

      return res.status(500).json({
        success: false,
        message
      });
    }
  };

  // Get workers
  getWorker = async (req: Request, res: Response) => {
    try {
      const response = await this.workerservice.getworker();

      return res.status(200).json({
        success: true,
        message: "Worker leads successfully found",
        response
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong";

      return res.status(500).json({
        success: false,
        message
      });
    }
  };

  // Update worker
  updateWorker = async (
    req: Request<{ id: string }>,
    res: Response
  ) => {
    try {
      const _id = req.params.id;
      const data = req.body;

      const result = await this.workerservice.updateWorker(
        _id,
        data
      );

      return res.status(200).json({
        success: true,
        data: result
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong";

      return res.status(500).json({
        success: false,
        message
      });
    }
  };

  // Delete worker
  deleteWorker = async (
    req: Request<{ id: string }>,
    res: Response
  ) => {
    try {
      const _id = req.params.id;

      const result = await this.workerservice.deleteWorker(_id);

      return res.status(200).json({
        success: true,
        message: "Worker lead successfully deleted",
        data: result
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong";

      return res.status(500).json({
        success: false,
        message
      });
    }
  };
}

// Dependency Injection
const workerrepo = new workerRepo(workerlead);

const workerService = new workerService1(workerrepo);

const workercontroller = new WorkerLeadController(workerService);

export default workercontroller;