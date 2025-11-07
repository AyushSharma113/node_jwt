import "./utils/loadEnv.ts";
import express from "express";
import cors from "cors";
const PORT = process.env.PORT || 3000;
const app = express();
//middlewares
app.use(express.json());
const corsOptions = {
    origin: process.env.URL,
    credentials: true
};
app.use(cors(corsOptions));
app.get('/', (req, res) => {
    res.send('i am just checking');
});
app.listen(PORT, () => {
    console.log('server is running on this port' + PORT);
});
//# sourceMappingURL=index.js.map