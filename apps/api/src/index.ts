import helmet from "helmet";
import cors from "cors";
import express, { NextFunction, Request, Response } from "express";
import compression from "compression";

const app = express();

app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());
