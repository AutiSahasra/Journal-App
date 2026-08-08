const jwt=require('jsonwebtoken')
const verify=(req,res,next)=>{
        let bt = req.header('Authorization')
        if(!bt)
        {
            res.send({message:"Invalid token"})
        }
        else{
            let t=bt.split(' ')[1]
            //verifying validity
            try{
                let decoded=jwt.verify(t,'abcd')
                req.user = decoded._id
                next()
            }
            catch(e)
            {
                res.send({message:"unauthorized access"})
            }
        }
}

module.exports=verify