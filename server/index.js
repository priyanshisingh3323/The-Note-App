import express from 'express'
import cors from'cors'
import authRouter from "./routes/auth.js";
import noteRouter from "./routes/note.js";
import connectToMongoDB from "./db/database.js";
import dotenv from "dotenv";
dotenv.config();

// import path from "path"
const app= express();

// const _dirname= path.resolve();
app.use(cors())
app.use(express.json());

app.use('/api/auth',authRouter)
// app.use('/api/auth/note', noteRouter);
app.use("/api/note", noteRouter);

// app.use(express.static(path.join(_dirname, "/frontend/dist")));
// app.get('*',(req,res)=>{
//     req.sendFile(path.resolve(_dirname,"frontend","dist"))
// })

app.listen(5000, () => {
    connectToMongoDB()
    console.log("server is running")
})