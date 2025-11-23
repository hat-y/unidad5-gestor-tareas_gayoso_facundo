import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import { connectDB } from "./database/connection";
import { TaskModel } from "./models/Task";
import taskRoutes from "./routes/tasks";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  }),
);
app.use(morgan("combined"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/tasks", taskRoutes);

app.use(
  (
    error: any,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction,
  ): void => {
    console.error("Unhandled error:", error);
    res.status(500).json({
      error: "Internal server error",
    });
  },
);

const initializeDatabase = async (): Promise<void> => {
  try {
    await connectDB();
    await TaskModel.createTable();
    console.log("Database tables initialized");
  } catch (error) {
    console.error("Database initialization failed:", error);
    process.exit(1);
  }
};

const startServer = async (): Promise<void> => {
  await initializeDatabase();

  app.listen(PORT, (): void => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  });
};

startServer().catch(console.error);

export default app;

