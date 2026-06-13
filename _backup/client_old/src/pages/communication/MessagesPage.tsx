import React, { useState, useEffect, useRef } from 'react';
import { Send, User as UserIcon } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { io, Socket } from 'socket.io-client';

const MessagesPage: React.FC = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [socket, setSocket] = useState<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchUsers();
    
    // Connect to Socket.io
    const newSocket = io(import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:3001');
    setSocket(newSocket);

    newSocket.on('receive_message', (message: any) => {
      setMessages((prev) => [...prev, message]);
      scrollToBottom();
    });

    return () => {
      newSocket.close();
    };
  }, []);

  useEffect(() => {
    if (selectedUser) {
      fetchMessages(selectedUser);
    }
  }, [selectedUser]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/users'); // Assuming this endpoint exists to list users
      setUsers(data.data || []);
    } catch (err) {
      // toast.error('Failed to load users');
    }
  };

  const fetchMessages = async (userId: string) => {
    try {
      const { data } = await api.get(`/communication/messages/${userId}`);
      setMessages(data.data || []);
      scrollToBottom();
    } catch (err) {
      toast.error('Failed to load messages');
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUser) return;

    try {
      const { data } = await api.post('/communication/messages', {
        receiverId: selectedUser,
        content: newMessage
      });
      
      // Opt: emit via socket if server doesn't do it automatically
      // socket?.emit('send_message', data.data);

      setMessages((prev) => [...prev, data.data]);
      setNewMessage('');
      scrollToBottom();
    } catch (err) {
      toast.error('Failed to send message');
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex bg-white rounded-xl shadow-sm border border-surface-200 overflow-hidden">
      {/* Sidebar - Users */}
      <div className="w-1/3 border-r border-surface-200 flex flex-col">
        <div className="p-4 border-b border-surface-200 bg-surface-50">
          <h2 className="font-bold font-display text-surface-900">Messages</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {users.map(user => (
            <button
              key={user.id}
              onClick={() => setSelectedUser(user.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${
                selectedUser === user.id ? 'bg-primary-50 text-primary-900' : 'hover:bg-surface-50 text-surface-700'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 flex-shrink-0">
                <UserIcon className="w-5 h-5" />
              </div>
              <div className="overflow-hidden">
                <div className="font-medium truncate">{user.firstName} {user.lastName}</div>
                <div className="text-xs text-surface-500 capitalize">{user.role}</div>
              </div>
            </button>
          ))}
          {users.length === 0 && (
            <div className="p-4 text-center text-surface-500 text-sm">No users found</div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-surface-50/50">
        {selectedUser ? (
          <>
            {/* Header */}
            <div className="p-4 border-b border-surface-200 bg-white flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                <UserIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-medium text-surface-900">
                  {users.find(u => u.id === selectedUser)?.firstName} {users.find(u => u.id === selectedUser)?.lastName}
                </div>
              </div>
            </div>

            {/* Messages list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div key={msg.id || idx} className={`flex ${msg.senderId === selectedUser ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[70%] p-3 rounded-2xl ${
                    msg.senderId === selectedUser 
                      ? 'bg-white border border-surface-200 text-surface-800 rounded-tl-none' 
                      : 'bg-primary-600 text-white rounded-tr-none'
                  }`}>
                    <p>{msg.content}</p>
                    <div className={`text-[10px] mt-1 ${msg.senderId === selectedUser ? 'text-surface-400' : 'text-primary-200'}`}>
                      {msg.createdAt ? new Date(msg.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Now'}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input area */}
            <div className="p-4 bg-white border-t border-surface-200">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="input flex-1"
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                />
                <button 
                  type="submit" 
                  disabled={!newMessage.trim()}
                  className="btn btn-primary p-3 flex-shrink-0"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-surface-400">
            <div className="w-16 h-16 rounded-full bg-surface-100 flex items-center justify-center mb-4">
              <UserIcon className="w-8 h-8 text-surface-300" />
            </div>
            <p>Select a user to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessagesPage;
