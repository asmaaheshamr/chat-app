import cloudinary from "../lib/cloudinary.js";
import { createToken } from "../lib/token.js";
import User from "../models/user.model.js"
import bcrypt from 'bcrypt'

export const signup = async (req, res) => {
    try {
        const { email, password, fullName } = req.body;
        // new data validation
        if (!email || !password || !fullName) {
            return res.status(400).json({ error: "please enter your fields" })
        }
        //check length of password
        if (password.length < 6) {
            return res.status(400).json({ error: "password must be at least 6 character long" })
        }
        // check of user exist
        const user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({ error: "User already exists!" })
        }
        //hashing password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        //create new user with new data
        const newUser = new User({
            fullName,
            email,
            password: hashedPassword
        })
        await newUser.save();
        return res.status(201).json({ email: email, fullName: fullName })
    } catch (error) {
        console.log('error in signup method', error.message)
        res.status(500).json({ error: "interal server error" })
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: "please enter all fields" })
    }
    if (password.length < 6) {
        return res.status(400).json({ error: "password must be 6 letters length at least" })
    }

    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({ error: "Invalid credentials!" })
    }
    try {
        const isPasswordMatch = await bcrypt.compare(password, user.password)
        if (!isPasswordMatch) {
            return res.status(400).json({ error: "Invalid Credentials!" })
        }
        createToken(user._id, res);

        return res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            profileImg: user.profileImg
        })

    } catch (error) {
        console.log("error in login method", error.message)
        return res.status(500).json({ error: "internal server error" })
    }
}

export const logout = async (req, res) => {
    try{
       res.cookie('token', '' , { maxAge: 0})
       res.status(200).json({ message: "logout successfully!" })

    }catch(error){
        console.log("error in logout method", error.message)
        return res.status(500).json({ error: "internal server error"})
    }
} 

export const updateprofile = async (req,res) => {
    try{
    const  { image, fullName} = req.body;
    const user = req.user
    if(!image && !fullName){
        return res.status(400).json({ message: "there is no image uploaded or upload name"})
    }
    //  update fullName and profilImage
    if(image){
        const imageUrl = (await cloudinary.uploader.upload(image)).secure_url
        const updateUser = await User.findByIdAndUpdate(user._id, { fullName: fullName, profileImg: imageUrl},  { new: true }).select('-password')
        res.status(200).json(updateUser);
    }
    // update fullName only
    const updateUser = await User.findByIdAndUpdate(user._id, { fullName: fullName}, { new: true }).select('-password')
    res.status(200).json(updateUser)
   }catch(error){
      console.log("error in updateProfile method",error.message);
      return res.status(500).json({error: "servel internel error"})
   }
}

export const checkAuth = async (req,res) => {
    try{
        res.status(200).json(req.user)
    }
    catch(error){
        console.log("error in checkAuth controller", error.message);
        res.status(500).json({ error: "internal server error"})
    }
}