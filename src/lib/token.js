import jwt from 'jsonwebtoken';
import { config } from 'dotenv';
config();

//generate token with userid and then send it eithin the cookies
export const createToken = (userid, res)=>{
    const token = jwt.sign({ userid } , process.env.JWT_SECRET, { expiresIn : '2d'})
    res.cookie('token' , token, {
        httpOnly : true,
        maxAge: 2 * 24 * 60 * 60 * 1000
    })
}