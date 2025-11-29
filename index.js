const express=require("express");
require("dotenv").config();
const cors = require("cors");

const app=express()
const mongoose=require("mongoose");
const{authRouter}=require("./routes/auth")
const{todoRouter}=require("./routes/todo")

const link=process.env.MONGO_URL

app.use(cors());             
app.use(express.json());

app.use(express.static("frontend"));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/frontend/index.html");
});





app.use("/auth",authRouter);
app.use("/todo",todoRouter)

async function main(){
  await mongoose.connect(link);
  app.listen(3001);
  console.log("connected on p3001")
}

main()



