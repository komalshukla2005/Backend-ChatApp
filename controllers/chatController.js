const Chat = require("../models/Chat");
const User = require("../models/User");

// Access or create 1-on-1 chat
exports.accessChat = async (req, res) => {
  const { userId } = req.body;
  if (!userId) {
    return res
      .status(400)
      .json({ success: false, message: "UserID not sent with request" });
  }
  
  try {
    let chat = await Chat.findOne({
      isGroupChat: false,
      $and: [
        { users: { $elemMatch: { $eq: req.user._id } } },
        { users: { $elemMatch: { $eq: userId } } },
      ],
    })
      .populate("users", "-password")
      .populate("latestMessage");
    
    if (chat) {
      return res.status(200).json(chat);
    } else {
      const newChat = await Chat.create({
        chatName: "sender",
        isGroupChat: false,
        users: [req.user._id, userId],
      });
      
      const fullChat = await Chat.findById(newChat._id)
        .populate("users", "-password");
      
      return res.status(200).json(fullChat);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Fetch all chats for the logged-in user
exports.fetchChats = async (req, res) => {
  try {
    let chats = await Chat.find({ users: { $elemMatch: { $eq: req.user._id } } })
      .populate("users", "-password")
      .populate("groupAdmin", "-password")
      .populate("latestMessage")
      .sort({ updatedAt: -1 });
    
    res.status(200).json(chats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create group chat
exports.createGroupChat = async (req, res) => {
  const { users, name } = req.body;
  
  if (!users || !name) {
    return res.status(400).json({ message: "Please fill all fields" });
  }
  
  try {
    let parsedUsers = users;
    if (parsedUsers.length < 2) {
      return res
        .status(400)
        .json({ message: "More than 2 users required to form a group" });
    }
    
    if (!parsedUsers.includes(req.user._id.toString())) {
      parsedUsers.push(req.user._id);
    }
    
    const groupChat = await Chat.create({
      chatName: name,
      users: parsedUsers,
      isGroupChat: true,
      groupAdmin: req.user._id,
    });
    
    const fullGroupChat = await Chat.findById(groupChat._id)
      .populate("users", "-password")
      .populate("groupAdmin", "-password");
    
    res.status(200).json(fullGroupChat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Rename group chat
exports.renameGroup = async (req, res) => {
  const { chatId, chatName } = req.body;
  
  try {
    const updatedChat = await Chat.findByIdAndUpdate(
      chatId,
      { chatName },
      { new: true }
    )
      .populate("users", "-password")
      .populate("groupAdmin", "-password");
    
    if (!updatedChat) {
      return res.status(404).json({ message: "Chat not found" });
    }
    
    res.json(updatedChat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add user to group
exports.addToGroup = async (req, res) => {
  const { chatId, userId } = req.body;
  
  try {
    const added = await Chat.findByIdAndUpdate(
      chatId,
      { $push: { users: userId } },
      { new: true }
    )
      .populate("users", "-password")
      .populate("groupAdmin", "-password");
    
    res.json(added);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove user from group
exports.removeFromGroup = async (req, res) => {
  const { chatId, userId } = req.body;
  
  try {
    const removed = await Chat.findByIdAndUpdate(
      chatId,
      { $pull: { users: userId } },
      { new: true }
    )
      .populate("users", "-password")
      .populate("groupAdmin", "-password");
    
    res.json(removed);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};