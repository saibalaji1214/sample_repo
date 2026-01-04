const express = require("express");
const router = express.Router();
const axios = require("axios");
const ChatModel = require("../models/chat_model");
const protectedRoute = require("../middleware/protectedResource");
const { EMERGENT_LLM_KEY, OPENAI_API_BASE } = require("../config");

// Send message to chatbot
router.post("/chat/message", protectedRoute, async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.user._id;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Get or create chat history
    let chatHistory = await ChatModel.findOne({ userId });
    
    if (!chatHistory) {
      chatHistory = new ChatModel({
        userId,
        messages: [],
      });
    }

    // Add user message to history
    chatHistory.messages.push({
      role: "user",
      content: message,
    });

    // Prepare messages for OpenAI
    const messages = [
      {
        role: "system",
        content: "You are a helpful learning assistant for CipherSchool, an online learning platform. Help students with their questions about courses, programming concepts, and learning guidance. Be friendly, encouraging, and educational.",
      },
      ...chatHistory.messages.slice(-10).map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
    ];

    // Call OpenAI API through Emergent integration
    const response = await axios.post(
      `${OPENAI_API_BASE}/chat/completions`,
      {
        model: "gpt-4o-mini",
        messages: messages,
        max_tokens: 500,
        temperature: 0.7,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${EMERGENT_LLM_KEY}`,
        },
      }
    );

    const aiResponse = response.data.choices[0].message.content;

    // Add AI response to history
    chatHistory.messages.push({
      role: "assistant",
      content: aiResponse,
    });

    chatHistory.updatedAt = new Date();
    await chatHistory.save();

    res.status(200).json({
      message: aiResponse,
      chatId: chatHistory._id,
    });
  } catch (error) {
    console.error("Chat error:", error.response?.data || error.message);
    res.status(500).json({ 
      error: "Failed to process message",
      details: error.response?.data?.error || error.message 
    });
  }
});

// Get chat history
router.get("/chat/history", protectedRoute, async (req, res) => {
  try {
    const userId = req.user._id;
    const chatHistory = await ChatModel.findOne({ userId });

    if (!chatHistory) {
      return res.status(200).json({ messages: [] });
    }

    res.status(200).json({ 
      messages: chatHistory.messages,
      chatId: chatHistory._id 
    });
  } catch (error) {
    console.error("Error fetching chat history:", error);
    res.status(500).json({ error: "Failed to fetch chat history" });
  }
});

// Clear chat history
router.delete("/chat/clear", protectedRoute, async (req, res) => {
  try {
    const userId = req.user._id;
    await ChatModel.findOneAndDelete({ userId });
    res.status(200).json({ message: "Chat history cleared" });
  } catch (error) {
    console.error("Error clearing chat history:", error);
    res.status(500).json({ error: "Failed to clear chat history" });
  }
});

module.exports = router;
