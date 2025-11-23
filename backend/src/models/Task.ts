import { pool } from "../database/connection";
import { Task, CreateTaskDTO, UpdateTaskDTO } from "../types/Task";

export class TaskModel {
  private static tableName: string = "tasks";

  static async create(taskData: CreateTaskDTO): Promise<Task> {
    const { titulo, descripcion, estado = "pendiente" } = taskData;

    const [result] = (await pool.execute(
      `INSERT INTO ${this.tableName} (titulo, descripcion, estado) VALUES (?, ?, ?)`,
      [titulo, descripcion, estado],
    )) as any;

    const task = await this.findById(result.insertId);
    if (!task) {
      throw new Error("Failed to create task");
    }
    return task;
  }

  static async findAll(): Promise<Task[]> {
    const [rows] = (await pool.execute(
      `SELECT * FROM ${this.tableName} ORDER BY created_at DESC`,
    )) as any;

    return rows;
  }

  static async findById(id: number): Promise<Task | null> {
    const [rows] = (await pool.execute(
      `SELECT * FROM ${this.tableName} WHERE id = ?`,
      [id],
    )) as any;

    return rows.length > 0 ? rows[0] : null;
  }

  static async update(
    id: number,
    taskData: UpdateTaskDTO,
  ): Promise<Task | null> {
    const fields = Object.keys(taskData);
    const values = Object.values(taskData);

    if (fields.length === 0) {
      return this.findById(id);
    }

    const setClause = fields
      .map((field: string): string => `${field} = ?`)
      .join(", ");

    await pool.execute(
      `UPDATE ${this.tableName} SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      [...values, id],
    );

    return this.findById(id);
  }

  static async delete(id: number): Promise<boolean> {
    const [result] = (await pool.execute(
      `DELETE FROM ${this.tableName} WHERE id = ?`,
      [id],
    )) as any;

    return result.affectedRows > 0;
  }

  static async createTable(): Promise<void> {
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS ${this.tableName} (
        id INT AUTO_INCREMENT PRIMARY KEY,
        titulo VARCHAR(255) NOT NULL,
        descripcion TEXT,
        estado ENUM('pendiente', 'completada') DEFAULT 'pendiente',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
  }
}

