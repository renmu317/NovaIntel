import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.resolve(__dirname, "..", ".env"),
});

import express from "express";
import router from "./routes";

const app = express();
app.use(express.json());
app.use(router);

app.listen(5001, () => {
  console.log("SAMS server is running on http://localhost:5001");
});

