import express from "express"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config();
import userRoutes from "./src/routes/userRoutes.js"
import noteRoutes from "./src/routes/noteRoutes.js"


const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/notes", noteRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
