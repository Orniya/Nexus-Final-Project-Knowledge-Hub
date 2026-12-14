import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

const app = express();

// Security middleware
app.use(helmet());

// Allow cross-origin requests
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// Limit repeated requests to protect the API
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: {
    message: "Too many requests. Please try again later.",
  },
});

app.use(limiter);

// Basic API health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to KnowledgeHub API!",
  });
});

export default app;