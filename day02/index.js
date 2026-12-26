const http = require("node:http");
const { json } = require("node:stream/consumers");

const server = http.createServer((req,res)=>{

        if (req.url == "/about"){
            let obj =  {
                status : 1,
                data :[ 
                    {
                        name:"aditya",
                        class:"bca"
                    },

                    2 
                ]
            }
                res.end(JSON.stringify(obj));

        }
        res.end("welcome to server");
})

server.listen(3000);

