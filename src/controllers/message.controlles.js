import User from "../models/user.model.js";
import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocketId, io } from "../lib/socket.js";
import message from "../models/message.model.js";


export const getUsers = async (req, res) => {
    const loggedInUserId = req.user.id;
    try {
        const users = await User.find({ _id: { $ne: loggedInUserId } }).select('-password') // All users except me 
        if (users.length == 0) {
            return res.status(404).json({ error: "there is no users!" })
        }
        console.log(users)
        return res.status(200).json(users);

    } catch (error) {
        console.log("there is an error in userSidebar", error.message);
        return  res.status(500).json({ error: "Internal server error!" })
    }

}

export const getMessage = async (req, res) => {
    const senderId = req.user._id;
    const { userId: receiverId } = req.params;
    try {
        const receiverUser = await User.findById(receiverId);
        if (!receiverUser) {
            return res.status(400).json({ error: "user not found!" })
        }

        const message = await Message.find({
            $or: [
                {
                    senderId: senderId,
                    receiverId: receiverId
                },
                {
                    senderId: receiverId,
                    receiverId: senderId
                }
            ]
        });
        if (message.length == 0) {
            return res.status(404).json({ error: "there is no message with selected user" })
        }
        return res.status(200).json(message);
    } catch (error) {
        console.log("error in getMessage method", error.message)
        return res.status(500).json({error : "servel internel error!"})
    }
}

export const sendMessage = async(req, res) => {
     const senderId = req.user._id;
     const { userId : receiverId} = req.params;
     const { text, image} = req.body;
     try{
        let imageUrl;
        if(image){
            imageUrl = (await cloudinary.uploader.upload(image)).secure_url
        }
        if(!text && !image){
            return res.status(400).json({error: "please enter your text or image"})
        }
         const newMessage = new message({
             senderId,
             receiverId,
             text,
             image: imageUrl
         })
          await newMessage.save();
         const receiverSocketId = getReceiverSocketId(receiverId);
         io.to(receiverSocketId).emit("newMessage", newMessage); // io.to() send one person only
         return res.status(200).json(newMessage)
     }catch(error){
        console.log("error in sendMessage method", error.message);
        return res.status(500).json({error: "internel server error"})
     }
}

export const deleteMessage = async(req,res) => {
    const userId = user._id;
    const { msgId } = req.params;
    try{
        const messageToDelete = await message.findById(msgId)
        if(!messageToDelete){
            return res.status(404).json({error: "message not found!"})
        }
        const receiverSocketId = getReceiverSocketId(messageToDelete.receiverId)
        await message.findByIdAndDelete(msgId);
        io.to(receiverSocketId).emit("messaeToDelete", { msgId: msgId, chatId: messageToDelete.receiverId})
        return res.status(200).json(messageToDelete);
    }catch(error){
        console.log("error in deleteMessae method", error.message);
        return res.status(500).json({error: "internel server error"})
    }
}



