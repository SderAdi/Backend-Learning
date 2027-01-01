const express = require("express");


const app = express();

app.use(express.json());

let notes = [];

app.post("/notes" ,(req,res)=>{
            notes.push(req.body);

            res.status(201).json({
                message:"post sucess"
            })
            
} )

app.get("/notes", (req , res) =>{
            res.status(200).json({
                msg:"sucessfuly fetch",
                notes :notes
            })
})

app.listen(3000, ()=>{
    console.log("server is running on port 3000");
})