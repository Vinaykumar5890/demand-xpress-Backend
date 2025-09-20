const jwt  = require("jsonwebtoken")

const auth  = (req,res,next)=>{
    const token = req.header("Authorization")?.replace("Bearer","").trim()
    if(!token) return res.status(401).send({error :"Access Denied"})
        try{
    const verifaction  = jwt.sign(token,process.env.JWT_SECRET)
    req.user = verifaction // attach user to req object
    next()
    }
    catch(err){
        res.status(400).send({error:"Invalid Token"})
    }

}
module.exports = auth
