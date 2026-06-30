const express = require("express");

const app = express();


app.use("/home",(req,res)=>{
   res.send("Welcome !")

})


app.use("/test",(req,res)=>{
   res.send("hello from server!")

})
app.use("/",(req,res)=>{
   res.send("namaste dev!")

})

app.listen(3000, ()=>{
    console.log("server is listening on port 3000")

})