import express, { Express, Request, Response } from "express";
import compression from "compression";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import http from "http";
import validateEnv from "@utils/validate-env";
import ENV from "@config/envars";
import routes from "@routes/index";
import { setupSwagger } from "@config/swagger";
import { errorHandler, notFoundHandler } from "@middlewares/error.middleware";
import { prometheusMetrics } from "@telemetry/index";

validateEnv();

// Initialize Prometheus metrics collection
prometheusMetrics;

const app: Express = express();

const PORT = ENV.PORT;
app.use(morgan("combined"));
app.use(cors());
app.use(helmet());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: false }));
app.use(compression());

app.get("/", (_req: Request, res: Response) => {
  res.send({ message: "Mini Invoicing Platform server is Running!!!" });
});

setupSwagger(app);
app.use("/api", routes);
app.use(errorHandler);
app.use(notFoundHandler);

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`); // replace with logger
  console.log(`Swagger docs available at: http://localhost:${PORT}/api-docs`);
});
