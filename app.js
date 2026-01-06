import express from "express"
import cors from "cors"
import * as bookRoutes from "./routes/bookRoutes.js"

const PORT = 3311;
const APP = express();

APP.use(express.json())
APP.use(cors("*"))

APP.use("/books", bookRoutes)

APP.listen(PORT,() =>{
    console.log(`The server is running on port: ${PORT}`)
}) 