import express, { Application, Request, Response } from "express";
import dotenv from "dotenv";
import routes from "./routes";

// set env variables
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Test response!" });
});

// api routes
app.use("/api", routes);

// start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
