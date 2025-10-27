import mongoose  from "mongoose";


const messageSchema = new mongoose.Schema({
    text: {
        type: String
    },
    image: {
        type: String,
        default: ""
    },
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }
}, { timestamps: true }); 


const message = mongoose.model("message", messageSchema);

export default message;