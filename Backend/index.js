import 'dotenv/config';
import cors from "cors";
import express from 'express';
import db from './db/db.config.js';
import mainRouter from './src/api/main.routes.js';
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", mainRouter);

// app.post('api/chat/conversations', (req, res)=>{
// res.send('post method')

// });

// app.get("api/chat/conversations", (req, res) => {
//   res.send("get method");
// });


async function startServer(){
try {
const connection = await db.getConnection();
console.log("Database connected successfully");
connection.release();

app.listen(3777, err =>{
if(err){
    throw err;   
}

console.log("server is running on port http://localhost:3777");
});

}catch (error) {
    console.error("Error connecting to the database:", error.message);
}
}

startServer();
