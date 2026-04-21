import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import compression from "compression";
import express, { NextFunction, Request, Response } from "express";
import { corsOption } from "./utils/cors";
import { AppError } from "./utils/app.error";
import { globalErrorHandler } from "@controllers/error.controller";
import { connectToDatabase, disconnectFromDatabase } from "@utils/database";
import { router as v1Router } from "@routes/v1/index";

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOption));
app.use(cookieParser());
app.use(compression());

// Import routes
(async function (): Promise<void> {
  try {
    app.use("/v1", v1Router);

    await connectToDatabase();

    app.listen(port, () => {
      console.log(`Server is running on port http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
    if (process.env.NODE_ENV === "production") {
      process.exit(1);
    }
  }
})();

// Handle unhandled routes
app.all("*", (req: Request, res: Response, next: NextFunction) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global error handling middleware
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: AppError, req: Request, res: Response, next: NextFunction) => {
  globalErrorHandler(err, res);
});

// Graceful shutdown
const serverTermination = async (signal: NodeJS.Signals) => {
  try {
    console.log(`Received ${signal}. Shutting down gracefully...`);

    await disconnectFromDatabase();
    process.exit(0);
  } catch (error) {
    console.error("Error during shutdown:", error);
    process.exit(1);
  }
};

// Handle termination signals
process.on("SIGINT", () => serverTermination("SIGINT"));
process.on("SIGTERM", () => serverTermination("SIGTERM"));


// curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent" \
//   -H 'Content-Type: application/json' \
//   -H 'X-goog-api-key: AIzaSyBjw_gvGuOjceEANlTgJBGx2_myekurnDQ' \
//   -X POST \
//   -d '{
//     "contents": [
//       {
//         "parts": [
//           {
//             "text": "Explain how AI works in a few words"
//           }
//         ]
//       }
//     ]
//   }'