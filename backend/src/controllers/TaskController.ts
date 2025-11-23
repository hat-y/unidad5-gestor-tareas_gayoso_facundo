import { Request, Response } from "express";
import { TaskModel } from "../models/Task";
import { CreateTaskDTO, UpdateTaskDTO } from "../types/Task";

export class TaskController {
  static async createTask(req: Request, res: Response): Promise<void> {
    try {
      const taskData: CreateTaskDTO = req.body;

      if (!taskData.titulo || !taskData.descripcion) {
        res.status(400).json({
          error: "Title and description are required",
        });
        return;
      }

      const task = await TaskModel.create(taskData);
      res.status(201).json({
        message: "Task created successfully",
        data: task,
      });
    } catch (error) {
      console.error("Error creating task:", error);
      res.status(500).json({
        error: "Internal server error",
      });
    }
  }

  static async getAllTasks(_req: Request, res: Response): Promise<void> {
    try {
      const tasks = await TaskModel.findAll();
      res.status(200).json({
        message: "Tasks retrieved successfully",
        data: tasks,
      });
    } catch (error) {
      console.error("Error fetching tasks:", error);
      res.status(500).json({
        error: "Internal server error",
      });
    }
  }

  static async getTaskById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          error: "Invalid task ID",
        });
        return;
      }

      const task = await TaskModel.findById(id);

      if (!task) {
        res.status(404).json({
          error: "Task not found",
        });
        return;
      }

      res.status(200).json({
        message: "Task retrieved successfully",
        data: task,
      });
    } catch (error) {
      console.error("Error fetching task:", error);
      res.status(500).json({
        error: "Internal server error",
      });
    }
  }

  static async updateTask(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const taskData: UpdateTaskDTO = req.body;

      if (isNaN(id)) {
        res.status(400).json({
          error: "Invalid task ID",
        });
        return;
      }

      const existingTask = await TaskModel.findById(id);
      if (!existingTask) {
        res.status(404).json({
          error: "Task not found",
        });
        return;
      }

      const updatedTask = await TaskModel.update(id, taskData);
      res.status(200).json({
        message: "Task updated successfully",
        data: updatedTask,
      });
    } catch (error) {
      console.error("Error updating task:", error);
      res.status(500).json({
        error: "Internal server error",
      });
    }
  }

  static async deleteTask(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          error: "Invalid task ID",
        });
        return;
      }

      const existingTask = await TaskModel.findById(id);
      if (!existingTask) {
        res.status(404).json({
          error: "Task not found",
        });
        return;
      }

      const deleted = await TaskModel.delete(id);

      if (deleted) {
        res.status(200).json({
          message: "Task deleted successfully",
        });
      } else {
        res.status(404).json({
          error: "Task not found",
        });
      }
    } catch (error) {
      console.error("Error deleting task:", error);
      res.status(500).json({
        error: "Internal server error",
      });
    }
  }
}

