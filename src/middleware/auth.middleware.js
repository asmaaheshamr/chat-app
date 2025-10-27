import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import { config } from 'dotenv'
config();

// export const protectRoute = async (req, res, next) => {
//     const token = req.cookies.token
//     if (!token) {
//         return res.status(401).json({ error: "forbidden!" })
//     }

//     const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
//     console.log("Token from cookie:", token);
//     console.log("decodedToken:", decodedToken); 
//     if (!decodedToken) {
//         return res.status(401).json({ error: "forbidden - invalid token" })
//     }

//     try {
//         const user = await User.findById(decodedToken.userid)
//         if (!user) {
//             return res.status(404).json({ error: "userid not found!" })
//         }
//         //add a new paramenter to the request object for the next calling method
//         req.user = user;
//         next()

//     } catch (error) {
//         console.log("error in protectroute ", error.message)
//         return res.status(500).json({ error: "internal server error" })
//     }
// }

export const protectRoute = async (req, res, next) => {
    try {
        let token = req.cookies.token;

        // لو مفيش كوكي، نشوف الهيدر
        if (!token && req.headers.authorization && req.headers.authorization.startsWith(" Bearer")) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({ error: "forbidden! no token" });
        }

        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

        if (!decodedToken) {
            return res.status(401).json({ error: "forbidden - invalid token" });
        }

        const user = await User.findById(decodedToken.userid);
        if (!user) {
            return res.status(404).json({ error: "userid not found!" });
        }

        req.user = user;
        next();

    } catch (error) {
        console.log("error in protectRoute:", error.message);
        return res.status(500).json({ error: "internal server error" });
    }
}