"use client"

import Image from "next/image";
import { AiInput } from "./_components/Ai_Input";
import { useState, useEffect, useRef } from "react";
import { MessageCircle, User } from "lucide-react";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [typingMessageId, setTypingMessageId] = useState(null);
  const [displayedText, setDisplayedText] = useState({});
  const [shouldAutoScroll, setShouldAutoScroll] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const isDreamDescription = (message) => {
    const lowerMessage = message.toLowerCase();
    
    // Dream indicators
    const dreamKeywords = [
      'i dreamed', 'i dreamt', 'had a dream', 'last night i', 'in my dream',
      'i was dreaming', 'nightmare', 'recurring dream', 'weird dream',
      'strange dream', 'vivid dream', 'lucid dream', 'i saw in a dream',
      'i found myself', 'suddenly i was', 'then i was'
    ];
    
    // Question indicators (not dreams)
    const questionWords = [
      'who are you', 'what are you', 'how do you', 'can you', 'do you',
      'what is', 'how to', 'why', 'when', 'where', 'which', 'whose',
      'hello', 'hi', 'hey', 'help me', 'explain', 'tell me about'
    ];
    
    // Check if it's clearly a question
    const isQuestion = questionWords.some(keyword => lowerMessage.includes(keyword)) || 
                      message.includes('?');
    
    // Check if it contains dream keywords
    const hasDreamKeywords = dreamKeywords.some(keyword => lowerMessage.includes(keyword));
    
    // If it has dream keywords, it's likely a dream
    if (hasDreamKeywords) return true;
    
    // If it's clearly a question, it's not a dream
    if (isQuestion) return false;
    
    // For longer messages without clear question words, assume it might be a dream
    return message.split(' ').length > 10;
  };

  const getGeneralResponse = async (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Handle identity questions
    if (lowerMessage.includes('who are you') || lowerMessage.includes('what are you')) {
      return `Hello! I'm Dreamo AI, your specialized dream interpretation assistant. I'm designed to help you explore and understand the meanings behind your dreams.

🌙 **What I do:**
• Analyze dream symbols and their possible meanings
• Help you understand emotional themes in your dreams
• Explore connections between dreams and your waking life
• Provide questions for deeper self-reflection

✨ **How to use me:**
Simply describe your dream in as much detail as you remember, and I'll offer insights and interpretations to help you understand what your subconscious might be telling you.

I approach dream interpretation with empathy and present possibilities rather than definitive answers, as dreams are deeply personal experiences.

👨‍💻 **Designed By Denis Ezekiel**

Would you like to share a dream with me?`;
    }
    
    // Handle greetings
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return `Hello! Welcome to Dreamo AI. I'm here to help you interpret and understand your dreams.

Whether you had a vivid dream last night, a recurring nightmare, or just a strange dream you can't stop thinking about, I'm here to help you explore its possible meanings.

Feel free to describe any dream you'd like to understand better!`;
    }
    
    // Handle help requests
    if (lowerMessage.includes('help') || lowerMessage.includes('how do')) {
      return `I'm here to help you understand your dreams! Here's how we can work together:

🔍 **Dream Analysis Process:**
1. **Share your dream** - Describe it in as much detail as you remember
2. **Symbol exploration** - I'll help identify key symbols and their meanings
3. **Emotional insights** - We'll explore the feelings and emotions in your dream
4. **Personal connections** - I'll help you find links to your waking life
5. **Reflection questions** - I'll provide questions to deepen your understanding

💭 **Tips for better dream interpretation:**
• Include as many details as you can remember
• Mention how you felt during and after the dream
• Share any recent life events that might be relevant
• Don't worry if the dream seems strange or doesn't make sense

What dream would you like to explore today?`;
    }
    
    // Default response for other general questions
    return `I'm Dreamo AI, and I specialize in dream interpretation and analysis. While I can chat with you about various topics, my expertise really shines when it comes to understanding dreams and their meanings.

If you have a dream you'd like to explore, I'd love to help you uncover its possible meanings and symbolism. Dreams can offer fascinating insights into our subconscious minds!

Is there a particular dream you'd like to discuss, or do you have questions about dream interpretation in general?`;
  };

  const interpretDream = async (dreamDescription) => {
    try {
      const response = await fetch('/api/interpret-dream', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: dreamDescription }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to interpret dream');
      }

      return data.interpretation;
    } catch (error) {
      console.error('Dream interpretation error:', error);
      return `I apologize, but I'm having trouble connecting to the dream interpretation service right now. Please try again in a moment.\n\nIn the meantime, here are some general approaches to dream interpretation:\n\n• **Symbols**: Consider what the main objects, people, or places in your dream might represent\n• **Emotions**: Pay attention to how you felt during the dream and upon waking\n• **Personal Context**: Think about what's happening in your life that might connect to the dream themes\n• **Questions to Reflect On**: What stood out most? What felt familiar or strange?\n\nFeel free to share your dream again, and I'll do my best to help interpret it!`;
    }
  };

  const handleNewMessage = async (userMessage) => {
    // Add user message
    const newUserMessage = {
      id: Date.now(),
      type: 'user',
      content: userMessage,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setIsTyping(true);
    
    try {
      let aiResponse;
      let responseDelay;
      
      // Determine if this is a dream description or general question
      if (isDreamDescription(userMessage)) {
        // For dreams, use the API and add longer delay for more realistic feel
        aiResponse = await interpretDream(userMessage);
        responseDelay = 2000 + Math.random() * 2000; // 2-4 seconds
      } else {
        // For general questions, respond quickly with built-in responses
        aiResponse = await getGeneralResponse(userMessage);
        responseDelay = 800 + Math.random() * 700; // 0.8-1.5 seconds
      }
      
      // Add AI response after delay
      setTimeout(() => {
        const aiMessageId = Date.now() + 1;
        const aiResponseObj = {
          id: aiMessageId,
          type: 'ai',
          content: aiResponse,
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, aiResponseObj]);
        setIsTyping(false);
        
        // Start typewriter effect
        setDisplayedText(prev => ({ ...prev, [aiMessageId]: '' }));
        setTypingMessageId(aiMessageId);
      }, responseDelay);
      
    } catch (error) {
      console.error('Error handling message:', error);
      setIsTyping(false);
      
      // Add error message
      setTimeout(() => {
        const errorMessageId = Date.now() + 1;
        const errorResponse = {
          id: errorMessageId,
          type: 'ai',
          content: 'I apologize, but I encountered an error. Please try again.',
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, errorResponse]);
        setDisplayedText(prev => ({ ...prev, [errorMessageId]: '' }));
        setTypingMessageId(errorMessageId);
      }, 1000);
    }
  };

  const hasMessages = messages.length > 0;

  // Auto-scroll to bottom when new messages arrive or when typing
  const scrollToBottom = () => {
    if (messagesEndRef.current && shouldAutoScroll) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Detect if user is at bottom of messages and handle header scroll effect
  const handleScroll = () => {
    if (messagesContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 100; // 100px threshold
      setShouldAutoScroll(isAtBottom);
      
      // Mobile header glassmorphism effect
      const shouldShowGlass = scrollTop > 10;
      console.log('Scroll:', scrollTop, 'Show glass:', shouldShowGlass); // Debug log
      setIsScrolled(shouldShowGlass);
    }
  };

  // Auto-scroll when messages change or typing starts
  useEffect(() => {
    if (shouldAutoScroll) {
      scrollToBottom();
    }
  }, [messages, isTyping, shouldAutoScroll]);

  // Auto-scroll during typewriter effect
  useEffect(() => {
    if (typingMessageId && shouldAutoScroll) {
      scrollToBottom();
    }
  }, [displayedText, typingMessageId, shouldAutoScroll]);

  // Typewriter effect for AI responses
  useEffect(() => {
    if (typingMessageId) {
      const message = messages.find(m => m.id === typingMessageId);
      if (message && message.type === 'ai') {
        const fullText = message.content;
        let currentIndex = 0;
        
        const typeInterval = setInterval(() => {
          if (currentIndex <= fullText.length) {
            setDisplayedText(prev => ({
              ...prev,
              [typingMessageId]: fullText.slice(0, currentIndex)
            }));
            currentIndex++;
          } else {
            clearInterval(typeInterval);
            setTypingMessageId(null);
          }
        }, 15); // Adjust speed here (lower = faster)
        
        return () => clearInterval(typeInterval);
      }
    }
  }, [typingMessageId, messages]);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large floating orb 1 - Responsive sizing */}
        <div className="absolute -top-20 md:-top-40 -right-20 md:-right-40 w-40 h-40 md:w-80 md:h-80 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        
        {/* Large floating orb 2 - Responsive sizing */}
        <div className="absolute -bottom-20 md:-bottom-40 -left-20 md:-left-40 w-40 h-40 md:w-80 md:h-80 bg-gradient-to-r from-pink-400 to-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob-reverse animation-delay-2000"></div>
        
        {/* Medium floating orb 3 - Responsive sizing */}
        <div className="absolute top-20 md:top-40 left-20 md:left-40 w-30 h-30 md:w-60 md:h-60 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float animation-delay-4000"></div>
        
        {/* Additional medium orb - Responsive sizing */}
        <div className="absolute bottom-20 md:bottom-40 right-20 md:right-40 w-26 h-26 md:w-52 md:h-52 bg-gradient-to-r from-green-400 to-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-6000"></div>
        
        {/* Small floating orbs with enhanced movement - Hide some on mobile */}
        <div className="hidden sm:block absolute top-10 md:top-20 right-10 md:right-20 w-16 h-16 md:w-32 md:h-32 bg-gradient-to-r from-green-400 to-blue-500 rounded-full mix-blend-multiply filter blur-lg opacity-60 animate-float"></div>
        
        <div className="absolute bottom-10 md:bottom-20 right-1/4 md:right-1/3 w-12 h-12 md:w-24 md:h-24 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-lg opacity-60 animate-blob-reverse animation-delay-4000"></div>
        
        {/* Extra small orbs for more dynamism - Hide on small screens */}
        <div className="hidden md:block absolute top-1/3 left-10 md:left-20 w-10 h-10 md:w-20 md:h-20 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full mix-blend-multiply filter blur-md opacity-50 animate-float animation-delay-2000"></div>
        
        <div className="hidden lg:block absolute bottom-1/3 left-1/4 w-8 h-8 md:w-16 md:h-16 bg-gradient-to-r from-rose-400 to-orange-500 rounded-full mix-blend-multiply filter blur-md opacity-50 animate-blob animation-delay-6000"></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {!hasMessages ? (
          // Welcome Screen
          <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
            {/* Logo Section */}
            <div className="mb-8 sm:mb-12 md:mb-16">
              <div className="flex items-center justify-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 mr-2 sm:mr-3 md:mr-4">
                  <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_1113_4460)">
                      <path d="M141.53 156.3C131.106 164 118.75 168.655 105.836 169.748C92.9231 170.84 79.9603 168.326 68.3915 162.485C56.8228 156.645 47.1024 147.708 40.313 136.67C33.5235 125.631 29.9317 112.925 29.9374 99.9654C29.9432 87.0061 33.5463 74.3028 40.3456 63.2704C47.1448 52.238 56.8731 43.3096 68.447 37.4797C80.021 31.6498 92.9861 29.1472 105.898 30.2508C118.811 31.3543 131.163 36.0206 141.58 43.73L160.97 20.73C146.17 9.34558 128.479 2.33198 109.899 0.483294C91.3192 -1.36539 72.5928 2.02468 55.8402 10.2697C39.0876 18.5147 24.9779 31.2853 15.1087 47.1355C5.23956 62.9857 0.00511905 81.2824 -0.00194596 99.9541C-0.00901097 118.626 5.21159 136.926 15.0688 152.784C24.9259 168.642 39.0259 181.423 55.7723 189.681C72.5187 197.938 91.2425 201.343 109.824 199.508C128.405 197.673 146.102 190.673 160.91 179.3L141.53 156.3Z" fill="url(#gradient1)"/>
                      <path d="M148.41 150.49L167.79 173.49C177.944 164.129 186.049 152.767 191.594 140.119C197.139 127.471 200.004 113.811 200.008 100.001C200.013 86.1908 197.157 72.5293 191.621 59.8775C186.084 47.2256 177.987 35.8577 167.84 26.49L148.44 49.49C155.267 56.0102 160.702 63.8471 164.415 72.5269C168.127 81.2068 170.042 90.5494 170.042 99.99C170.042 109.431 168.127 118.773 164.415 127.453C160.702 136.133 155.267 143.97 148.44 150.49H148.41Z" fill="url(#gradient2)"/>
                    </g>
                    <defs>
                      <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1e40af" />
                        <stop offset="100%" stopColor="#7c3aed" />
                      </linearGradient>
                      <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#f97316" />
                      </linearGradient>
                      <clipPath id="clip0_1113_4460">
                        <rect width="200" height="200" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
                  Dreamo AI
                </h1>
              </div>
            </div>

            {/* Main Question */}
            <div className="mb-8 sm:mb-10 md:mb-12 px-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-700 text-center mb-4">
                Tell me about your dream
              </h2>
              <p className="text-lg sm:text-xl text-slate-600 text-center max-w-2xl mx-auto">
                Share your dream, ask questions, or just say hello - I'm here to help with dream interpretation!
              </p>
            </div>

            {/* Input Area - Centered */}
            <div className="w-full max-w-2xl">
              <AiInput onSendMessage={handleNewMessage} />
            </div>
          </div>
        ) : (
          // Chat Interface
          <div className="flex-1 flex flex-col">
            {/* Header with Logo Only - Fixed with mobile glass effect */}
            <div className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
              isScrolled ? 'bg-white/95 backdrop-blur-lg border-b-2 border-blue-200 shadow-lg md:bg-transparent md:backdrop-blur-none md:border-none md:shadow-none' : ''
            }`}>
              <div className="px-4 py-3 sm:py-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 mr-3">
                    <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clipPath="url(#clip0_1113_4460)">
                        <path d="M141.53 156.3C131.106 164 118.75 168.655 105.836 169.748C92.9231 170.84 79.9603 168.326 68.3915 162.485C56.8228 156.645 47.1024 147.708 40.313 136.67C33.5235 125.631 29.9317 112.925 29.9374 99.9654C29.9432 87.0061 33.5463 74.3028 40.3456 63.2704C47.1448 52.238 56.8731 43.3096 68.447 37.4797C80.021 31.6498 92.9861 29.1472 105.898 30.2508C118.811 31.3543 131.163 36.0206 141.58 43.73L160.97 20.73C146.17 9.34558 128.479 2.33198 109.899 0.483294C91.3192 -1.36539 72.5928 2.02468 55.8402 10.2697C39.0876 18.5147 24.9779 31.2853 15.1087 47.1355C5.23956 62.9857 0.00511905 81.2824 -0.00194596 99.9541C-0.00901097 118.626 5.21159 136.926 15.0688 152.784C24.9259 168.642 39.0259 181.423 55.7723 189.681C72.5187 197.938 91.2425 201.343 109.824 199.508C128.405 197.673 146.102 190.673 160.91 179.3L141.53 156.3Z" fill="url(#gradient1)"/>
                        <path d="M148.41 150.49L167.79 173.49C177.944 164.129 186.049 152.767 191.594 140.119C197.139 127.471 200.004 113.811 200.008 100.001C200.013 86.1908 197.157 72.5293 191.621 59.8775C186.084 47.2256 177.987 35.8577 167.84 26.49L148.44 49.49C155.267 56.0102 160.702 63.8471 164.415 72.5269C168.127 81.2068 170.042 90.5494 170.042 99.99C170.042 109.431 168.127 118.773 164.415 127.453C160.702 136.133 155.267 143.97 148.44 150.49H148.41Z" fill="url(#gradient1)"/>
                        <path d="M148.41 150.49L167.79 173.49C177.944 164.129 186.049 152.767 191.594 140.119C197.139 127.471 200.004 113.811 200.008 100.001C200.013 86.1908 197.157 72.5293 191.621 59.8775C186.084 47.2256 177.987 35.8577 167.84 26.49L148.44 49.49C155.267 56.0102 160.702 63.8471 164.415 72.5269C168.127 81.2068 170.042 90.5494 170.042 99.99C170.042 109.431 168.127 118.773 164.415 127.453C160.702 136.133 155.267 143.97 148.44 150.49H148.41Z" fill="url(#gradient2)"/>
                      </g>
                      <defs>
                        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#1e40af" />
                          <stop offset="100%" stopColor="#7c3aed" />
                        </linearGradient>
                        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f59e0b" />
                          <stop offset="100%" stopColor="#f97316" />
                        </linearGradient>
                        <clipPath id="clip0_1113_4460">
                          <rect width="200" height="200" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                  <h1 className="text-lg sm:text-xl font-semibold text-slate-800">
                    Dreamo AI
                  </h1>
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div 
              ref={messagesContainerRef}
              onScroll={handleScroll}
              className="flex-1 overflow-y-auto pb-24 pt-20 scrollbar-hide"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                WebkitScrollbar: 'none'
              }}
            >
              <div className={`mx-auto px-4 py-6 ${hasMessages ? 'max-w-5xl' : 'max-w-4xl'}`}>
                {messages.map((message) => (
                  <div key={message.id} className={`mb-6 flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex max-w-[85%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      {/* Avatar */}
                      <div className={`flex-shrink-0 ${message.type === 'user' ? 'ml-3' : 'mr-3'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          message.type === 'user' 
                            ? 'bg-blue-600' 
                            : 'bg-gradient-to-r from-blue-500 to-purple-600 p-1'
                        }`}>
                          {message.type === 'user' ? (
                            <User className="w-4 h-4 text-white" />
                          ) : (
                            <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clipPath="url(#clip0_ai_avatar)">
                                <path d="M141.53 156.3C131.106 164 118.75 168.655 105.836 169.748C92.9231 170.84 79.9603 168.326 68.3915 162.485C56.8228 156.645 47.1024 147.708 40.313 136.67C33.5235 125.631 29.9317 112.925 29.9374 99.9654C29.9432 87.0061 33.5463 74.3028 40.3456 63.2704C47.1448 52.238 56.8731 43.3096 68.447 37.4797C80.021 31.6498 92.9861 29.1472 105.898 30.2508C118.811 31.3543 131.163 36.0206 141.58 43.73L160.97 20.73C146.17 9.34558 128.479 2.33198 109.899 0.483294C91.3192 -1.36539 72.5928 2.02468 55.8402 10.2697C39.0876 18.5147 24.9779 31.2853 15.1087 47.1355C5.23956 62.9857 0.00511905 81.2824 -0.00194596 99.9541C-0.00901097 118.626 5.21159 136.926 15.0688 152.784C24.9259 168.642 39.0259 181.423 55.7723 189.681C72.5187 197.938 91.2425 201.343 109.824 199.508C128.405 197.673 146.102 190.673 160.91 179.3L141.53 156.3Z" fill="white"/>
                                <path d="M148.41 150.49L167.79 173.49C177.944 164.129 186.049 152.767 191.594 140.119C197.139 127.471 200.004 113.811 200.008 100.001C200.013 86.1908 197.157 72.5293 191.621 59.8775C186.084 47.2256 177.987 35.8577 167.84 26.49L148.44 49.49C155.267 56.0102 160.702 63.8471 164.415 72.5269C168.127 81.2068 170.042 90.5494 170.042 99.99C170.042 109.431 168.127 118.773 164.415 127.453C160.702 136.133 155.267 143.97 148.44 150.49H148.41Z" fill="white"/>
                              </g>
                              <defs>
                                <clipPath id="clip0_ai_avatar">
                                  <rect width="200" height="200" fill="white"/>
                                </clipPath>
                              </defs>
                            </svg>
                          )}
                        </div>
                      </div>
                      
                      {/* Message Content */}
                      <div className={`rounded-2xl px-4 py-3 ${
                        message.type === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-white border border-slate-200 text-slate-700 shadow-sm'
                      }`}>
                        <div className="text-sm sm:text-base leading-relaxed whitespace-pre-line">
                          {message.type === 'ai' && typingMessageId === message.id 
                            ? (
                              <>
                                {displayedText[message.id] || ''}
                                <span className="animate-pulse">|</span>
                              </>
                            )
                            : message.type === 'ai' && displayedText[message.id] !== undefined
                            ? displayedText[message.id]
                            : message.content
                          }
                        </div>
                        <div className={`text-xs mt-2 ${
                          message.type === 'user' ? 'text-blue-100' : 'text-slate-500'
                        }`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Typing Indicator */}
                {isTyping && (
                  <div className="mb-6 flex justify-start">
                    <div className="flex max-w-[85%]">
                      <div className="flex-shrink-0 mr-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center p-1">
                          <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_typing_avatar)">
                              <path d="M141.53 156.3C131.106 164 118.75 168.655 105.836 169.748C92.9231 170.84 79.9603 168.326 68.3915 162.485C56.8228 156.645 47.1024 147.708 40.313 136.67C33.5235 125.631 29.9317 112.925 29.9374 99.9654C29.9432 87.0061 33.5463 74.3028 40.3456 63.2704C47.1448 52.238 56.8731 43.3096 68.447 37.4797C80.021 31.6498 92.9861 29.1472 105.898 30.2508C118.811 31.3543 131.163 36.0206 141.58 43.73L160.97 20.73C146.17 9.34558 128.479 2.33198 109.899 0.483294C91.3192 -1.36539 72.5928 2.02468 55.8402 10.2697C39.0876 18.5147 24.9779 31.2853 15.1087 47.1355C5.23956 62.9857 0.00511905 81.2824 -0.00194596 99.9541C-0.00901097 118.626 5.21159 136.926 15.0688 152.784C24.9259 168.642 39.0259 181.423 55.7723 189.681C72.5187 197.938 91.2425 201.343 109.824 199.508C128.405 197.673 146.102 190.673 160.91 179.3L141.53 156.3Z" fill="white"/>
                              <path d="M148.41 150.49L167.79 173.49C177.944 164.129 186.049 152.767 191.594 140.119C197.139 127.471 200.004 113.811 200.008 100.001C200.013 86.1908 197.157 72.5293 191.621 59.8775C186.084 47.2256 177.987 35.8577 167.84 26.49L148.44 49.49C155.267 56.0102 160.702 63.8471 164.415 72.5269C168.127 81.2068 170.042 90.5494 170.042 99.99C170.042 109.431 168.127 118.773 164.415 127.453C160.702 136.133 155.267 143.97 148.44 150.49H148.41Z" fill="white"/>
                            </g>
                            <defs>
                              <clipPath id="clip0_typing_avatar">
                                <rect width="200" height="200" fill="white"/>
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                      </div>
                      <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Invisible scroll target */}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input Area - Fixed at bottom of viewport */}
            <div className="fixed bottom-0 left-0 right-0 z-30">
              <div className={`mx-auto ${hasMessages ? 'max-w-5xl' : 'max-w-4xl'}`}>
                <AiInput onSendMessage={handleNewMessage} />
              </div>
            </div>
          </div>
        )}
        
        {/* Footer Note */}
        <div className="pb-6 px-4">
          <p className="text-slate-500 text-center text-xs sm:text-sm">
            Dreamo AI provides interpretations for exploration, not definitive meanings. Trust your own insights about your dreams.
          </p>
        </div>
      </div>
    </div>
  );
}
