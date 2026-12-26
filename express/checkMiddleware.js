// let myToken = "12345"

let checkToken = (req,res,next)=>{
    console.log(req.query.token);
        if ( req.query.token == "" || req.query.token == undefined){
               return res.send(
                    {staus:0,
                     msg:"fill the token"
                    }
                )
        }

        if (req.query.token != process.env.mytoken ){
            return res.send({
                status:0,
                msg:"please entre correct token"
            })
        }

        next();
}

let mypaas = "1234";
let checkPaas = (req,res,next)=>{
        if (req.query.paas =="" || req.query.paas == undefined){
           return res.json(
                {
                    status:0,
                    msg:"entre password"
                }
            )
        }
        if (req.query.paas != mypaas ){
           return res.json({
                status:0,
                msg:"Incorrect paas"
            })
        }

        next();
}

    module.exports = {checkToken , checkPaas};