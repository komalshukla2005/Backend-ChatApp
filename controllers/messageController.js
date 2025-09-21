const Message = require("../models/Message");
const Chat = require("../models/Chat");

exports.sendMessage = async (req, res) => {
  try {
    const { content, chatId } = req.body;
    if (!content || !chatId) {
      return res.status(400).json({ message: "Content and ChatId required" });
    }
    
    let newMessage = {
      sender: req.user._id, 
      content,
      chat: chatId,
    }
    
    let message = await Message.create(newMessage);
    message = await message.populate("sender", "name email")
    message = await message.populate("chat")
    message = await message.populate("chat.users", "name email")
    
    await Chat.findByIdAndUpdate(chatId, { latestMessage: message })
    
    res.status(200).json(message);
  } catch (error) {
    console.log("Error in sendMessage:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get All messages of a specific chat
exports.allMessages = async (req, res) => {
  try {
    console.log("Looking for chatId:", req.params.chatId);
    
    const messages = await Message.find({ chat: req.params.chatId })
      .populate("sender", "name email")
      .populate("chat")
      .sort({ createdAt: 1 }); 
    
    console.log("Found messages count:", messages.length);
    
    res.status(200).json(messages);
  } catch (error) {
    console.log("Error in allMessages:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}