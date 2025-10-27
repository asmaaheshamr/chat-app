import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        minlength: 6,
        required: true,
    },
    profileImg: {
        type: String,
        default: ""
    }
}, { timestamps: true }); // علشان اعرف user do create  امتي و عمل account امتي

const User = mongoose.model("User", userSchema)

export default User;