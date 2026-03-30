import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/useContextHooks';
import { HiOutlineChatAlt2, HiOutlineX, HiOutlinePaperAirplane, HiOutlineSparkles } from 'react-icons/hi';

const MOCK_RESPONSES = {
  attendance: [
    "Your attendance is tracked in real-time. Navigate to the Attendance section to see your detailed records per subject.",
    "Tip: Maintain at least 75% attendance to avoid academic consequences. Check your current stats on the dashboard!",
    "You can view subject-wise attendance breakdown and absent dates in the Attendance page.",
  ],
  marks: [
    "Your marks are available in the Marks section. You can see subject-wise performance and exam-wise breakdowns.",
    "If you have concerns about your grades, I recommend reviewing the Smart Insights page for personalized study tips.",
    "Your Health Score is calculated from attendance, marks, and activity — it gives a holistic view of your performance.",
  ],
  schedule: [
    "Check the Timeline section for your academic schedule and upcoming events.",
    "Your timetable and class schedule are available in the Timeline page of the student dashboard.",
  ],
  profile: [
    "You can view and review your profile details in the My Profile section.",
    "Your profile shows your enrollment number, department, semester, and contact details.",
  ],
  goals: [
    "You can set and track personal academic goals in the Goals section. Try setting a target attendance or marks goal!",
    "The Goals feature helps you stay on track — set SMART goals and monitor your progress!",
  ],
  help: [
    "I can help you with: attendance queries, marks information, schedule questions, profile details, and goal setting.",
    "Ask me anything about your academic life! I can guide you to the right section in StudentOS.",
  ],
  default: [
    "I'm your StudentOS AI assistant! I can help with attendance, marks, schedule, and more. What would you like to know?",
    "That's a great question! Let me point you to the right section. Try checking the Dashboard for an overview of all your stats.",
    "I'm here to help! For detailed academic information, explore the specific sections in the sidebar.",
    "StudentOS provides real-time insights into your academic journey. Navigate using the sidebar to find what you need!",
  ],
};

const getBotResponse = (message, userRole) => {
  const msg = message.toLowerCase();
  if (msg.includes('attendance') || msg.includes('absent') || msg.includes('present')) {
    return MOCK_RESPONSES.attendance[Math.floor(Math.random() * MOCK_RESPONSES.attendance.length)];
  }
  if (msg.includes('mark') || msg.includes('grade') || msg.includes('score') || msg.includes('exam')) {
    return MOCK_RESPONSES.marks[Math.floor(Math.random() * MOCK_RESPONSES.marks.length)];
  }
  if (msg.includes('schedule') || msg.includes('timetable') || msg.includes('class') || msg.includes('timeline')) {
    return MOCK_RESPONSES.schedule[Math.floor(Math.random() * MOCK_RESPONSES.schedule.length)];
  }
  if (msg.includes('profile') || msg.includes('enrollment') || msg.includes('department')) {
    return MOCK_RESPONSES.profile[Math.floor(Math.random() * MOCK_RESPONSES.profile.length)];
  }
  if (msg.includes('goal') || msg.includes('target') || msg.includes('achieve')) {
    return MOCK_RESPONSES.goals[Math.floor(Math.random() * MOCK_RESPONSES.goals.length)];
  }
  if (msg.includes('help') || msg.includes('what can') || msg.includes('how to')) {
    return MOCK_RESPONSES.help[Math.floor(Math.random() * MOCK_RESPONSES.help.length)];
  }
  if (userRole === 'FACULTY' || userRole === 'ADMIN') {
    if (msg.includes('student')) return `As ${userRole}, you can manage students from the Students section. You can view performance metrics, mark attendance, and add remarks.`;
    if (msg.includes('report') || msg.includes('analytics')) return 'Analytics and reports are available in the Admin Dashboard — check the charts for student performance distribution.';
  }
  return MOCK_RESPONSES.default[Math.floor(Math.random() * MOCK_RESPONSES.default.length)];
};

const QUICK_PROMPTS = [
  { label: '📊 My attendance?', text: 'What is my attendance status?' },
  { label: '📝 My marks?', text: 'Show me my marks and grades' },
  { label: '🎯 Set a goal', text: 'How can I set academic goals?' },
  { label: '❓ Get help', text: 'What can you help me with?' },
];

const AIChatWidget = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'bot',
      text: `Hello ${user?.fullName?.split(' ')[0] || 'there'}! 👋 I'm your StudentOS AI assistant. How can I help you today?`,
      time: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => { scrollToBottom(); }, [messages]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), role: 'user', text: text.trim(), time: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    await new Promise(r => setTimeout(r, 800 + Math.random() * 700));

    const botReply = getBotResponse(text, user?.role);
    setMessages(prev => [...prev, { id: Date.now() + 1, role: 'bot', text: botReply, time: new Date() }]);
    setIsTyping(false);
  };

  const handleSend = () => sendMessage(input);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (date) => date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        id="ai-chat-toggle"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
        style={{
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          boxShadow: '0 8px 32px rgba(99, 102, 241, 0.5)',
        }}
        aria-label="Open AI Chat"
      >
        {isOpen
          ? <HiOutlineX className="w-6 h-6 text-white" />
          : (
            <div className="relative">
              <HiOutlineSparkles className="w-6 h-6 text-white" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
            </div>
          )
        }
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          id="ai-chat-window"
          className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          style={{
            background: 'rgba(15, 10, 46, 0.97)',
            border: '1px solid rgba(99, 102, 241, 0.25)',
            backdropFilter: 'blur(20px)',
            height: '520px',
            boxShadow: '0 24px 80px rgba(99, 102, 241, 0.3)',
            animation: 'slideUpChat 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          }}
        >
          {/* Header */}
          <div
            className="flex items-center gap-3 px-4 py-3 border-b"
            style={{ borderColor: 'rgba(99, 102, 241, 0.15)', background: 'rgba(99, 102, 241, 0.1)' }}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
            >
              <HiOutlineSparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">StudentOS AI</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <p className="text-xs" style={{ color: '#94a3b8' }}>Always here to help</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div
            className="flex-1 overflow-y-auto p-4 space-y-3"
            style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(99,102,241,0.3) transparent' }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'bot' && (
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center mr-2 flex-shrink-0 mt-1"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
                  >
                    <HiOutlineSparkles className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
                <div className="max-w-[78%]">
                  <div
                    className="px-3 py-2.5 rounded-xl text-sm leading-relaxed"
                    style={msg.role === 'user' ? {
                      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                      color: 'white',
                      borderRadius: '16px 16px 4px 16px',
                    } : {
                      background: 'rgba(99, 102, 241, 0.1)',
                      color: '#e2e8f0',
                      border: '1px solid rgba(99, 102, 241, 0.15)',
                      borderRadius: '4px 16px 16px 16px',
                    }}
                  >
                    {msg.text}
                  </div>
                  <p className="text-xs mt-1 px-1" style={{ color: '#64748b' }}>
                    {formatTime(msg.time)}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start items-center gap-2">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
                >
                  <HiOutlineSparkles className="w-3.5 h-3.5 text-white" />
                </div>
                <div
                  className="px-3 py-2.5 rounded-xl flex items-center gap-1"
                  style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.15)' }}
                >
                  {[0, 1, 2].map(i => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-indigo-400"
                      style={{ animation: `typingDot 1.4s ease-in-out ${i * 0.2}s infinite` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick prompts */}
          {messages.length <= 2 && (
            <div className="px-3 pb-2 flex gap-1.5 flex-wrap">
              {QUICK_PROMPTS.map((p) => (
                <button
                  key={p.label}
                  onClick={() => sendMessage(p.text)}
                  className="text-xs px-2.5 py-1.5 rounded-lg transition-all hover:scale-105"
                  style={{
                    background: 'rgba(99, 102, 241, 0.12)',
                    border: '1px solid rgba(99, 102, 241, 0.2)',
                    color: '#a5b4fc',
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div
            className="px-3 py-3 border-t flex items-center gap-2"
            style={{ borderColor: 'rgba(99, 102, 241, 0.15)' }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..."
              className="flex-1 px-3 py-2 rounded-xl text-sm outline-none"
              style={{
                background: 'rgba(99, 102, 241, 0.08)',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                color: '#e2e8f0',
              }}
              id="ai-chat-input"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
              id="ai-chat-send"
            >
              <HiOutlinePaperAirplane className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUpChat {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes typingDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </>
  );
};

export default AIChatWidget;
