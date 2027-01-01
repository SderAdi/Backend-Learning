// let express = require("express");



// let app = express();

// app.use(express.json());

// app.get("/", (req, res) => {
//         res.send("database is response")
// })

// app.get("/students", (req, res) => {

// })


// app.listen(4000, ()=>{
//         console.log("server is running on port 4000")
// })


//promises

function login(username, password) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (username === "Aditya" && password === "1234") {
                resolve("Login Successful");
            } else {
                reject("Wrong Username or Password");
            }

        }, 2000);

    });
}

login("Aditya", "134")
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });