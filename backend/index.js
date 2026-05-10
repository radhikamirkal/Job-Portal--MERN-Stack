import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
import userRoutes from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js" 
import jobRoute from "./routes/jobs.route.js" 
import applicationRoute from "./routes/application.route.js" 


dotenv.config({});

const app = express();

// app.get("/home", (req, res) => {
//     return res.status(200).json({ message: "This is backend" ,
//         success: true
//      })
// });


app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const corsOptions = {
  origin: true,
  credentials: true,
};

app.use(cors(corsOptions));

const PORT =process.env.PORT || 3000;

app.use("/api/v1/user", userRoutes);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);





app.listen(PORT, () => {
    connectDB();
  console.log(`Server is running on port ${PORT}`);
});