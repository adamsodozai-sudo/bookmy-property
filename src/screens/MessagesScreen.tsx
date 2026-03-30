import { useState, useRef, useEffect } from 'react';
import { Search, Send, MoreVertical, Phone, Video, Image, Paperclip, Smile, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Conversation, Message } from '../types';

const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: '1',
    participantName: 'Malibu Rentals',
    participantImage: 'https://picsum.photos/seed/author1/100/100',
    lastMessage: 'The villa is available for those dates!',
    timestamp: '2m ago',
    unreadCount: 2,
    messages: [
      { id: 'm1', senderId: 'other', text: 'Hi, I saw your listing for the Luxury Beachfront Villa.', timestamp: '10:00 AM' },
      { id: 'm2', senderId: 'me', text: 'Hello! Is it available for the first week of July?', timestamp: '10:05 AM' },
      { id: 'm3', senderId: 'other', text: 'The villa is available for those dates!', timestamp: '10:10 AM' },
    ]
  },
  {
    id: '2',
    participantName: 'Grand Hyatt',
    participantImage: 'https://picsum.photos/seed/author2/100/100',
    lastMessage: 'Your booking has been confirmed.',
    timestamp: '1h ago',
    unreadCount: 0,
    messages: [
      { id: 'm4', senderId: 'other', text: 'Welcome to Grand Hyatt Tokyo.', timestamp: 'Yesterday' },
      { id: 'm5', senderId: 'other', text: 'Your booking has been confirmed.', timestamp: 'Yesterday' },
    ]
  },
  {
    id: '3',
    participantName: 'LA Luxury Rentals',
    participantImage: 'https://picsum.photos/seed/author6/100/100',
    lastMessage: 'What time would you like to pick up the Tesla?',
    timestamp: '3h ago',
    unreadCount: 0,
    messages: [
      { id: 'm6', senderId: 'me', text: 'I\'m interested in the Model S Plaid.', timestamp: '3h ago' },
      { id: 'm7', senderId: 'other', text: 'What time would you like to pick up the Tesla?', timestamp: '3h ago' },
    ]
  }
];

export default function MessagesScreen() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(MOCK_CONVERSATIONS[0]);
  const [newMessage, setNewMessage] = useState('');
  const [conversations, setConversations] = useState(MOCK_CONVERSATIONS);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [selectedConversation?.messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const message: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      text: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedConversations = conversations.map(conv => {
      if (conv.id === selectedConversation.id) {
        return {
          ...conv,
          messages: [...conv.messages, message],
          lastMessage: newMessage,
          timestamp: 'Just now'
        };
      }
      return conv;
    });

    setConversations(updatedConversations);
    setSelectedConversation(updatedConversations.find(c => c.id === selectedConversation.id) || null);
    setNewMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 h-[calc(100vh-12rem)]">
      <div className="bg-white border border-outline-variant/10 rounded-[2.5rem] shadow-sm overflow-hidden flex h-full">
        {/* Sidebar */}
        <div className={`w-full md:w-80 lg:w-96 border-r border-outline-variant/10 flex flex-col ${selectedConversation ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-6 border-b border-outline-variant/10">
            <h2 className="text-2xl font-black tracking-tighter text-on-surface mb-4">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
              <input 
                type="text" 
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>
          <div className="flex-grow overflow-y-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv)}
                className={`w-full p-4 flex items-center gap-4 hover:bg-surface-container-low transition-all border-b border-outline-variant/5 ${selectedConversation?.id === conv.id ? 'bg-primary/5' : ''}`}
              >
                <div className="relative shrink-0">
                  <img src={conv.participantImage} alt={conv.participantName} className="w-12 h-12 rounded-xl object-cover" referrerPolicy="no-referrer" />
                  {conv.unreadCount > 0 && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-on-primary text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                      {conv.unreadCount}
                    </div>
                  )}
                </div>
                <div className="flex-grow text-left overflow-hidden">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-bold text-on-surface truncate">{conv.participantName}</h4>
                    <span className="text-[10px] text-on-surface-variant">{conv.timestamp}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant truncate">{conv.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className={`flex-grow flex flex-col ${!selectedConversation ? 'hidden md:flex' : 'flex'}`}>
          {selectedConversation ? (
            <>
              {/* Header */}
              <div className="p-4 border-b border-outline-variant/10 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-10">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setSelectedConversation(null)}
                    className="md:hidden p-2 text-on-surface-variant hover:text-primary transition-all"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <img src={selectedConversation.participantImage} alt={selectedConversation.participantName} className="w-10 h-10 rounded-xl object-cover" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-bold text-on-surface leading-none mb-1">{selectedConversation.participantName}</h4>
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      <span className="text-[10px] text-on-surface-variant font-medium">Online</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-on-surface-variant hover:bg-primary/5 rounded-xl transition-all"><Phone size={20} /></button>
                  <button className="p-2 text-on-surface-variant hover:bg-primary/5 rounded-xl transition-all"><Video size={20} /></button>
                  <button className="p-2 text-on-surface-variant hover:bg-primary/5 rounded-xl transition-all"><MoreVertical size={20} /></button>
                </div>
              </div>

              {/* Messages Area */}
              <div 
                ref={scrollRef}
                className="flex-grow overflow-y-auto p-6 space-y-4 bg-surface-container-lowest"
              >
                {selectedConversation.messages.map((msg) => (
                  <div 
                    key={msg.id}
                    className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] p-4 rounded-2xl text-sm ${
                      msg.senderId === 'me' 
                        ? 'bg-primary text-on-primary rounded-tr-none shadow-md shadow-primary/10' 
                        : 'bg-white border border-outline-variant/10 text-on-surface rounded-tl-none'
                    }`}>
                      <p className="leading-relaxed">{msg.text}</p>
                      <div className={`text-[10px] mt-2 ${msg.senderId === 'me' ? 'text-on-primary/60 text-right' : 'text-on-surface-variant'}`}>
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-outline-variant/10 bg-white">
                <div className="flex items-center gap-2 bg-surface-container-low p-2 rounded-2xl border border-outline-variant/10">
                  <button className="p-2 text-on-surface-variant hover:text-primary transition-all"><Paperclip size={20} /></button>
                  <button className="p-2 text-on-surface-variant hover:text-primary transition-all"><Image size={20} /></button>
                  <input 
                    type="text" 
                    placeholder="Type a message..."
                    className="flex-grow bg-transparent border-none focus:outline-none text-sm px-2"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button className="p-2 text-on-surface-variant hover:text-primary transition-all"><Smile size={20} /></button>
                  <button 
                    onClick={handleSendMessage}
                    className="p-3 bg-primary text-on-primary rounded-xl shadow-lg shadow-primary/20 hover:scale-105 transition-all active:scale-95"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-grow flex flex-col items-center justify-center text-center p-12">
              <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center text-primary mb-6">
                <Send size={40} />
              </div>
              <h3 className="text-2xl font-bold text-on-surface mb-2">Select a conversation</h3>
              <p className="text-on-surface-variant max-w-xs">Choose a chat from the sidebar to start messaging with sellers and partners.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
