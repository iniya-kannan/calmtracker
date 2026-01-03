import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = "AIzaSyBcnzmc7n1vtM9zOBlJgSfbcZPW5ukbFAA";

async function testGeminiAPI() {
  try {
    console.log("Testing Gemini API...");
    
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = "Hello, can you respond with a simple greeting?";
    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    console.log("✅ Gemini API Response:", response.text());
    return true;
  } catch (error) {
    console.error("❌ Gemini API Error:", error.message);
    return false;
  }
}

testGeminiAPI();
