import express from "express";
import db from "./config/db.js";
import appRoutes from "./routes/routes.js";

const PORT = 5050;
const app = express();
app.use(express.json());
app.use("/", appRoutes);

app.listen(PORT, async () => {
  try {
    await db.sync();
    console.log("База данных успешно подключена");
  } catch (error) {
    console.log("Произошла ошибка при подключении базы данных: " + error.message);
  }
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
