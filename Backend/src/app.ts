import cors from "cors";
import express from "express";
import {
  errorHandler,
  notFoundHandler,
} from "./Middlewares/error.middleware.ts";
import { sessionMiddleware } from "./Middlewares/session.middleware.ts";
import router from "./routes.ts";

const app = express();
app.use(express.json());
app.use(sessionMiddleware)

app.use(cors({
  origin: "http://localhost:5173", // puerto de Vite
  credentials: true,               // ← necesario para las sesiones
}));



app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", router);

// Aqui se ponen los middlewares de error
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
