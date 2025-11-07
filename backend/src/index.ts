import "./utils/loadEnv.ts"
import express, { urlencoded } from "express";
import cors from "cors";
import connectDB from "./utils/db.ts";
import cookieParser from 'cookie-parser'
import userRoute from './routes/user.route.ts'


const PORT = process.env.PORT || 3000;
const app = express()


//middlewares
app.use(express.json());
app.use(cookieParser());
app.use(urlencoded({ extended: true }));


const corsOptions = {
    origin: process.env.URL,
    credentials: true
}
app.use(cors(corsOptions));

app.use('/user', userRoute)

app.get('/', (req, res)=> {
    res.send('i am just checking')
})


app.listen(PORT, ()=> {
    connectDB()
    console.log('server is running on this port ' + PORT)
})