import express, { Application, Request, Response } from "express";
import routes from "./routes";
import { requestLogger } from "./middlewares/requestLogger";

// set env variables
// dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(requestLogger);

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Test response!" });
});

// api routes
app.use("/api", routes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
