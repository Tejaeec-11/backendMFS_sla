import jwt from 'jsonwebtoken'
export const verifyToken = (req,res,next)=>{

    try {
        
        // console.log(req.headers.authorization);

        const authHeaders = req.headers.authorization

        if(!authHeaders){
            res.status(401).json({msg:"Token Required"})
            return
        }
           
        if(!authHeaders.startsWith("Bearer ")) {
            res.status(401).json({msg:"Token Required"})
            return

        }

        // const token = authHeaders.slice(7).trim();
        const token = authHeaders.split(" ")[1]

        console.log(token);

        const decoded = jwt.verify(token,process.env.JWT_SECRET,{algorithms:["HS256"]})
        
        console.log(decoded);

        req.myuserdatas = decoded

        next()
        

    } catch (error) {

        console.log(error);

        res.status(500).json({msg:"Internal Server error"})
        
        
    }

}