const express=require("express");
const app=express();

app.use("/admin",(req,res)=> {
    res.send("Hello from evone");
});

app.use("/test",(req,res)=> {
    res.send("Hello from everyone");
});

app.listen(3000,()=>{
    console.log("server is running smoothly");
});