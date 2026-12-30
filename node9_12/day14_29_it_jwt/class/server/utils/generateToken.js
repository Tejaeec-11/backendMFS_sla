import jwt  from "jsonwebtoken";

export const cookieOptions = ()=>({
    httpOnly:true,
    secure:process.env.NODE_ENV === "development",
    sameSite:"lax",
    path:"/"
})




const generateToken = (res,userid)=>{


    console.log(res,userid);


    const token = jwt.sign({id:userid},process.env.JWT_SECRET,{algorithm:"HS256",expiresIn:"1d"})
    

   res.cookie("token",token,{...cookieOptions(),maxAge:24 * 60 * 60 * 1000})
    
   console.log('token',token);
   

   return token


}

export default generateToken