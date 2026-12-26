let express = require("express");
require('dotenv').config();

let {checkToken, checkPaas} = require("./checkMiddleware");

let app = express();
app.use(express.json());


console.log(process.env.mytoken);



app.get("/" ,(req , res)=>{
         res.send("hello express")
})

app.get("/dtls", checkToken, checkPaas, (req, res)=>{
        res.send({status:1,
             name:"aditya",
              course:"bca"});
})

app.post("/dtls", (req,res)=>{
    console.log(req.body);
        res.send({
            user: req.body
        })
})

app.listen(3000, ()=>{
    console.log("server is running");
})