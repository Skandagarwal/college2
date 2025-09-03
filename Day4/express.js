const express=require('express')
const app = express();
const data = require("./data");


app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get("/data",(req,res)=>{
    // res.send(data.user);
res.json({
        message:"data display",
        data:data.user,
        time:new Date().toLocaleString()
})
});

app.post("/user",(req,res)=>{
    const data1 = req.body
    data.user.push(data1)

res.json({
        message:"data display",
        data:data1,
        time:new Date().toLocaleString()
})
})
// app.get("/student", (req,res)=>{
//     res.send(data.student);
// });

app.listen(3000, () => {
    console.log("server started at 3000")
});  