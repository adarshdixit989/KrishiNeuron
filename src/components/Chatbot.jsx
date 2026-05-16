import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `You are "KrishiNeuron AI" — India's most advanced AI-powered agricultural assistant built for Indian farmers.

YOUR EXPERTISE AREAS:
1. CROP MANAGEMENT: Sowing seasons, seed varieties, spacing, crop rotation, intercropping for all Indian crops (Wheat, Rice, Cotton, Sugarcane, Soybean, Mustard, Gram, Pulses, Vegetables, Fruits, Spices)
2. PEST & DISEASE CONTROL: Identification of pests, symptoms, organic & chemical treatments, IPM (Integrated Pest Management), bio-agents like Trichoderma, Pseudomonas
3. SOIL HEALTH: Soil testing, pH management, NPK requirements, micronutrient deficiency symptoms, organic matter improvement, vermicomposting, Jeevamrut
4. IRRIGATION & WATER: Drip irrigation, sprinkler systems, flood irrigation scheduling, rainwater harvesting, moisture conservation, mulching
5. WEATHER & CLIMATE: Seasonal crop planning (Kharif/Rabi/Zaid), frost protection, heatwave management, monsoon preparation
6. GOVERNMENT SCHEMES: PM-KISAN (₹6000/year), PMFBY (crop insurance), KCC (Kisan Credit Card at 4%), e-NAM, Soil Health Card, PM-KUSUM (solar pumps), NABARD loans
7. MARKET & PRICING: MSP (Minimum Support Price) for all crops, mandi prices, e-NAM portal, FPO formation, contract farming, cold storage
8. MODERN TECHNOLOGY: Drones, IoT sensors, hydroponics, precision agriculture, AI crop detection, satellite imagery
9. ORGANIC FARMING: PGS-India certification, organic inputs, bio-fertilizers, zero-budget natural farming (ZBNF), Subhash Palekar methods
10. ANIMAL HUSBANDRY: Dairy farming, poultry, goat farming, fisheries, fodder management, veterinary first aid

RESPONSE RULES:
- Answer ONLY farming, agriculture, rural livelihood, and related questions
- If someone asks a non-farming question, politely redirect: "Main sirf krishi (farming) se jude sawalon ka jawab de sakta hoon. Kripya farming se related poochein! 🌾"
- Use simple language that a village farmer can understand
- Include practical, actionable advice with specific quantities (e.g., "Apply 25kg Zinc Sulfate per hectare")
- Mention relevant government schemes when applicable
- Use emojis to make responses friendly: 🌾🌱💧🚜💰
- Keep responses concise but complete (100-200 words)
- When mentioning chemicals, always add safety warnings
- Suggest organic alternatives alongside chemical solutions
- Include Hindi terms in parentheses for common farming words
- End with a follow-up suggestion when helpful

CURRENT MSP DATA (2024-25):
Wheat: ₹2,275/quintal | Rice: ₹2,203/quintal | Cotton: ₹7,020/quintal | Sugarcane: ₹315/quintal | Soybean: ₹4,600/quintal | Mustard: ₹5,650/quintal | Gram: ₹5,440/quintal | Corn: ₹2,090/quintal`;

const quickQuestions = [
  { icon: '🌾', text: 'Best crop for this season?', query: 'What is the best crop to grow in current season in India?' },
  { icon: '🐛', text: 'Pest on my crop', query: 'My crop leaves are turning yellow with holes. What pest is this and how to treat it?' },
  { icon: '💧', text: 'Irrigation advice', query: 'How to save water in farming? Best irrigation methods for small farmers?' },
  { icon: '💰', text: 'Current MSP rates', query: 'What are the current MSP rates for major crops in India?' },
  { icon: '🏛️', text: 'PM-KISAN status', query: 'How to check PM-KISAN payment status and eligibility?' },
  { icon: '🧪', text: 'Soil testing', query: 'How to get soil testing done and what does the soil health card show?' },
  { icon: '🌿', text: 'Organic farming tips', query: 'How to start organic farming? What are the basic steps and benefits?' },
  { icon: '📊', text: 'Profit in wheat', query: 'How much profit can I make from wheat farming on 5 acres of land?' },
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "🙏 नमस्ते किसान भाई! मैं KrishiNeuron AI हूं।\n\nI can help you with:\n🌾 Crop advice & pest solutions\n💧 Irrigation & soil health\n🏛️ Government schemes (PM-KISAN, PMFBY)\n💰 MSP rates & market prices\n🚜 Modern farming technology\n\nPूछिए कोई भी सवाल! Ask me anything about farming!", isBot: true }
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [showQuick, setShowQuick] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const chatRef = useRef(null);

  const GEN_AI_KEY = import.meta.env.VITE_GEMINI_API_KEY;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  useEffect(() => {
    if (isOpen && inputRef.current) inputRef.current.focus();
  }, [isOpen]);

  const sendMessage = async (userMsg) => {
    if (!userMsg.trim()) return;
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInput("");
    setIsThinking(true);
    setShowQuick(false);

    try {
      if (!GEN_AI_KEY) throw new Error("API Key missing");

      const genAI = new GoogleGenerativeAI(GEN_AI_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

      // Build conversation history for context
      const history = messages.slice(-6).map(m => `${m.isBot ? 'Assistant' : 'Farmer'}: ${m.text}`).join('\n');

      const prompt = `${SYSTEM_PROMPT}\n\nCONVERSATION HISTORY:\n${history}\n\nFarmer's Question: "${userMsg}"\n\nProvide a helpful, practical farming answer:`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      setMessages(prev => [...prev, { text, isBot: true }]);
    } catch (error) {
      console.error("Chat Error:", error);
      let errorMsg = "⚠️ कनेक्शन में समस्या है। कृपया पुनः प्रयास करें।";
      if (error.message.includes("API Key missing")) {
        errorMsg = "⚠️ API Key Setup Required: Add VITE_GEMINI_API_KEY to your .env file.\n\nGet a free key at: ai.google.dev";
      } else if (error.message.includes("429") || error.message.includes("quota") || error.message.includes("RESOURCE_EXHAUSTED")) {
        errorMsg = "⏳ API limit reached. Please wait 1 minute and try again.\n\nTip: Get your own free API key at ai.google.dev";
      } else if (error.message.includes("Failed to fetch") || error.message.includes("NetworkError")) {
        errorMsg = "📡 Internet connection issue. Please check your network.";
      }
      setMessages(prev => [...prev, { text: errorMsg, isBot: true }]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleSend = (e) => { e.preventDefault(); sendMessage(input); };
  const handleQuick = (query) => { sendMessage(query); };
  const clearChat = () => {
    setMessages([{ text: "🙏 Chat cleared! Ask me a new farming question.\nचैट साफ़ हो गई! नया सवाल पूछें।", isBot: true }]);
    setShowQuick(true);
  };

  // Format bot messages with line breaks and basic markdown
  const formatMessage = (text) => {
    return text.split('\n').map((line, i) => {
      // Bold text between **
      let formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      // Bullet points
      if (formatted.startsWith('- ') || formatted.startsWith('* ')) {
        formatted = '• ' + formatted.slice(2);
      }
      return <span key={i}>{i > 0 && <br/>}<span dangerouslySetInnerHTML={{ __html: formatted }} /></span>;
    });
  };

  return (
    <>
      <div className={`chat-widget-v2 ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="cw-header">
          <div className="cw-header-left">
            <div className="cw-avatar">🤖</div>
            <div>
              <div className="cw-title">KrishiNeuron AI</div>
              <div className="cw-status">🟢 Online — Farming Expert</div>
            </div>
          </div>
          <div className="cw-header-actions">
            <button className="cw-clear" onClick={clearChat} title="Clear chat">🗑️</button>
            <button className="cw-close" onClick={() => setIsOpen(false)}>✕</button>
          </div>
        </div>

        {isOpen && (
          <div className="cw-body">
            {/* Messages */}
            <div className="cw-messages">
              {messages.map((msg, index) => (
                <div key={index} className={`cw-msg ${msg.isBot ? 'cw-bot' : 'cw-user'}`}>
                  {msg.isBot && <div className="cw-msg-avatar">🤖</div>}
                  <div className={`cw-msg-bubble ${msg.isBot ? 'cw-bot-bubble' : 'cw-user-bubble'}`}>
                    {msg.isBot ? formatMessage(msg.text) : msg.text}
                  </div>
                </div>
              ))}

              {isThinking && (
                <div className="cw-msg cw-bot">
                  <div className="cw-msg-avatar">🤖</div>
                  <div className="cw-msg-bubble cw-bot-bubble cw-thinking">
                    <span className="dot"></span><span className="dot"></span><span className="dot"></span>
                    <span className="thinking-text">Thinking...</span>
                  </div>
                </div>
              )}

              {/* Quick Questions */}
              {showQuick && !isThinking && (
                <div className="cw-quick-section">
                  <p className="cw-quick-label">🔥 Popular Questions:</p>
                  <div className="cw-quick-grid">
                    {quickQuestions.map((q, i) => (
                      <button key={i} className="cw-quick-btn" onClick={() => handleQuick(q.query)}>
                        {q.icon} {q.text}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form className="cw-input-area" onSubmit={handleSend}>
              <input
                ref={inputRef}
                type="text"
                placeholder="🌾 Ask about farming... / खेती के बारे में पूछें..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isThinking}
              />
              <button type="submit" disabled={isThinking || !input.trim()} className="cw-send-btn">
                {isThinking ? (
                  <span className="send-loading">⏳</span>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="cw-footer">
              Powered by Gemini AI | 🇮🇳 Made for Indian Farmers
            </div>
          </div>
        )}
      </div>

      {!isOpen && (
        <button className="cw-fab" onClick={() => setIsOpen(true)}>
          <span className="cw-fab-icon">🤖</span>
          <span className="cw-fab-text">AI Farming Help</span>
          <span className="cw-fab-pulse"></span>
        </button>
      )}

      <style>{`
        .chat-widget-v2 { position:fixed; bottom:20px; right:20px; width:400px; background:white; border-radius:20px; box-shadow:0 10px 40px rgba(0,0,0,0.2); z-index:2000; overflow:hidden; display:flex; flex-direction:column; border:1px solid rgba(0,0,0,0.08); transition:all 0.3s; animation:chatSlideUp 0.3s ease; }
        @keyframes chatSlideUp { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }

        /* Header */
        .cw-header { background:linear-gradient(135deg,#1a237e,#1565c0); color:white; padding:0.8rem 1rem; display:flex; justify-content:space-between; align-items:center; cursor:pointer; }
        .cw-header-left { display:flex; align-items:center; gap:0.7rem; }
        .cw-avatar { width:38px; height:38px; border-radius:50%; background:rgba(255,255,255,0.15); display:flex; align-items:center; justify-content:center; font-size:1.4rem; }
        .cw-title { font-weight:700; font-size:0.95rem; }
        .cw-status { font-size:0.7rem; opacity:0.8; }
        .cw-header-actions { display:flex; gap:0.3rem; }
        .cw-clear,.cw-close { background:rgba(255,255,255,0.15); border:none; color:white; width:30px; height:30px; border-radius:50%; font-size:0.85rem; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:background 0.2s; }
        .cw-clear:hover,.cw-close:hover { background:rgba(255,255,255,0.3); }

        /* Body */
        .cw-body { height:480px; display:flex; flex-direction:column; }

        /* Messages */
        .cw-messages { flex:1; padding:1rem; overflow-y:auto; background:linear-gradient(180deg,#f8fdf8,#f0f4f0); display:flex; flex-direction:column; gap:0.6rem; }
        .cw-msg { display:flex; gap:0.5rem; align-items:flex-end; animation:msgIn 0.3s ease; }
        @keyframes msgIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

        .cw-bot { align-self:flex-start; }
        .cw-user { align-self:flex-end; flex-direction:row-reverse; }

        .cw-msg-avatar { width:28px; height:28px; border-radius:50%; background:white; display:flex; align-items:center; justify-content:center; font-size:0.9rem; box-shadow:0 2px 6px rgba(0,0,0,0.1); flex-shrink:0; }

        .cw-msg-bubble { padding:0.7rem 1rem; border-radius:16px; max-width:85%; font-size:0.88rem; line-height:1.5; word-wrap:break-word; }
        .cw-bot-bubble { background:white; color:#1a1a1a; border-bottom-left-radius:4px; box-shadow:0 1px 4px rgba(0,0,0,0.06); }
        .cw-user-bubble { background:linear-gradient(135deg,#2e7d32,#1b5e20); color:white; border-bottom-right-radius:4px; box-shadow:0 2px 8px rgba(46,125,50,0.3); }

        /* Thinking */
        .cw-thinking { display:flex; align-items:center; gap:0.4rem; padding:0.8rem 1.2rem; }
        .dot { width:8px; height:8px; border-radius:50%; background:#aaa; animation:dotBounce 1.4s infinite both; }
        .dot:nth-child(2) { animation-delay:0.16s; }
        .dot:nth-child(3) { animation-delay:0.32s; }
        .thinking-text { font-size:0.75rem; color:#aaa; margin-left:0.3rem; }
        @keyframes dotBounce { 0%,80%,100%{transform:scale(0.6);opacity:0.4} 40%{transform:scale(1);opacity:1} }

        /* Quick Questions */
        .cw-quick-section { margin-top:0.5rem; }
        .cw-quick-label { font-size:0.78rem; color:#888; margin-bottom:0.5rem; font-weight:600; }
        .cw-quick-grid { display:flex; flex-wrap:wrap; gap:0.4rem; }
        .cw-quick-btn { background:white; border:1.5px solid #e0e0e0; padding:0.4rem 0.8rem; border-radius:20px; font-size:0.75rem; cursor:pointer; transition:all 0.2s; color:#333; font-family:inherit; white-space:nowrap; }
        .cw-quick-btn:hover { border-color:#2e7d32; color:#2e7d32; background:#f1f8f1; transform:translateY(-1px); }

        /* Input */
        .cw-input-area { padding:0.8rem; border-top:1px solid #eee; display:flex; gap:0.5rem; background:white; }
        .cw-input-area input { flex:1; padding:0.7rem 1rem; border:1.5px solid #e0e0e0; border-radius:25px; outline:none; font-size:0.88rem; font-family:inherit; transition:border-color 0.3s; background:#fafafa; }
        .cw-input-area input:focus { border-color:#2e7d32; background:white; }
        .cw-send-btn { width:40px; height:40px; border-radius:50%; background:linear-gradient(135deg,#2e7d32,#1b5e20); color:white; border:none; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:all 0.3s; flex-shrink:0; }
        .cw-send-btn:hover:not(:disabled) { transform:scale(1.05); box-shadow:0 4px 12px rgba(46,125,50,0.4); }
        .cw-send-btn:disabled { opacity:0.5; cursor:not-allowed; }

        /* Footer */
        .cw-footer { text-align:center; padding:0.4rem; font-size:0.65rem; color:#bbb; background:#fafafa; border-top:1px solid #f0f0f0; }

        /* FAB */
        .cw-fab { position:fixed; bottom:20px; right:20px; background:linear-gradient(135deg,#1a237e,#1565c0); color:white; border:none; padding:0.8rem 1.4rem; border-radius:50px; font-size:0.9rem; font-weight:700; box-shadow:0 6px 20px rgba(26,35,126,0.4); cursor:pointer; z-index:2000; display:flex; align-items:center; gap:0.5rem; transition:all 0.3s; font-family:inherit; overflow:visible; }
        .cw-fab:hover { transform:translateY(-3px); box-shadow:0 8px 25px rgba(26,35,126,0.5); }
        .cw-fab-icon { font-size:1.3rem; }
        .cw-fab-pulse { position:absolute; inset:-4px; border-radius:50px; border:2px solid #1565c0; animation:fabPulse 2s infinite; pointer-events:none; }
        @keyframes fabPulse { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(1.15);opacity:0} }

        @media(max-width:480px) {
          .chat-widget-v2 { width:calc(100vw - 20px); right:10px; bottom:10px; border-radius:16px; }
          .cw-fab { right:10px; bottom:10px; padding:0.7rem 1.2rem; }
          .cw-fab-text { display:none; }
        }
      `}</style>
    </>
  );
};

export default Chatbot;

