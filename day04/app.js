const express = require("express");


const app = express();

app.use(express.json());

let notes = [];


// post method  how to send data to server
app.post("/notes" ,(req,res)=>{
            notes.push(req.body);

            res.status(201).json({
                message:"post sucess"
            })
            
} )

// get method how req to server to show data
app.get("/notes", (req , res) =>{
            res.status(200).json({
                msg:"sucessfuly fetch",
                notes :notes
            })
})

// delete method how to delte the data by index
app.delete("/notes/:i" , (req, res) => {
    const index = req.params.i 
    console.log(index)
    delete notes[index];

    res.status(200).json({
        message: "notes delete sucessfully"
    })
})

// patch method how to update data by index
app.patch("/notes/:i", (req,res) =>{

    const index = req.params.i;
    const course = req.body.course;
    const name = req.body.name;
    notes[index].course = course;
    notes[index].name = name;


    res.status(200).json({
        message:"update successful"
    })
})



app.listen(3000, ()=>{
    console.log("server is running on port 3000");
})