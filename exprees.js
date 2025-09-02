const express=require("express")
const app = express();
const data = require("./data");

app.get("/data",(req,res)=>{
    res.send(data.user);
});
app.get("/student",(req,res)=>{
    res.send(data.student);
});

// app.get(("/"),(req,res)=>{
//     res.send("helloooo");
// });
// app.get("/name", (req,res)=> {
//     res.send("skand");
// });
// app.post("/page",(req,res)=>{
//     res.send("this is my page.")
// });
app.listen(3000, () => {
    console.log("server started at 3000")
});  
