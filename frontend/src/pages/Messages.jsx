import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { Send, User as UserIcon, Loader2, Info, MessageSquare, ShieldCheck } from 'lucide-react';
import PaymentModal from '../components/PaymentModal';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { io } from 'socket.io-client';

const Messages = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [clientId, setClientId] = useState(null);
    const [clientInfo, setClientInfo] = useState(null);
    const [jobInfo, setJobInfo] = useState(null);
    const messagesEndRef = useRef(null);
    const [socket, setSocket] = useState(null);
    const [userInfo, setUserInfo] = useState(null);
    const [showPayment, setShowPayment] = useState(false);

    const handlePaymentSuccess = async (paymentData) => {
        try {
            const escrowResponse = await axios.post('/api/payments/escrow', {
                jobId: jobInfo?._id,
                freelancerId: clientId,
                amount: jobInfo?.budget || 0,
                paymentMethod: paymentData.paymentMethod,
                upiId: paymentData.upiId
            });

            toast.success('Funds safely secured in Escrow!');
            setShowPayment(false);

            const { data } = await axios.post('/api/messages', {
                recipient: clientId,
                content: `✅ OFFICIAL PLATFORM NOTICE: You have been officially hired for the project "${jobInfo?.title || 'Active Gig'}". The client has securely funded the escrow (TXN: ${escrowResponse.data.transactionId}). You may begin working!`,
                jobId: jobInfo?._id
            });
            setMessages([...messages, data]);
            setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Payment processing failed');
            setShowPayment(false);
        }
    };

    useEffect(() => {
        const fetchUserAndChat = async () => {
            const userStr = localStorage.getItem('userInfo');
            if (!userStr) {
                toast.error('Please login to view messages');
                navigate('/login');
                return;
            }
            const user = JSON.parse(userStr);
            setUserInfo(user);

            // Access token
            const token = user.token;
            if (token) {
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            }

            // Init socket
            const newSocket = io(window.location.hostname === 'localhost' ? 'http://localhost:5000' : '/');
            setSocket(newSocket);

            let targetClient = null;
            if (location.state?.client) {
                targetClient = location.state.client;
                setClientId(targetClient._id);
                setClientInfo(targetClient);
                setJobInfo(location.state.job);
            } else {
                toast.info('No active recipient selected.');
                setLoading(false);
                return;
            }

            // Fetch messages
            try {
                const { data } = await axios.get(`/api/messages/${targetClient._id}`);
                setMessages(data);
                
                // Join personal room for realtime setup
                newSocket.emit('join_room', user._id);
            } catch (err) {
                toast.error('Failed to load messages');
            } finally {
                setLoading(false);
                setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
            }
        };

        fetchUserAndChat();
    }, [location.state, navigate]);

    useEffect(() => {
        if (socket) {
            socket.on('new_message', (msg) => {
                // If message is from the client we're chatting with
                if (msg.sender === clientId) {
                    setMessages((prev) => [...prev, msg]);
                    setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
                }
            });
        }
        return () => {
            if (socket) socket.off('new_message');
        }
    }, [socket, clientId]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !clientId) return;

        try {
            const { data } = await axios.post('/api/messages', {
                recipient: clientId,
                content: newMessage,
                jobId: jobInfo?._id
            });
            setMessages([...messages, data]);
            setNewMessage('');
            setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
        } catch (err) {
            toast.error('Failed to send message');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
            <Navbar />
            
            <div className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-6 py-8 flex flex-col">
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm flex-1 flex flex-col overflow-hidden">
                    
                    {/* Header */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900 z-10">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold overflow-hidden border border-indigo-200">
                                {clientInfo?.profilePhoto ? (
                                    <img src={clientInfo.profilePhoto} alt={clientInfo.name} className="w-full h-full object-cover" />
                                ) : (
                                    <UserIcon size={24} />
                                )}
                            </div>
                            <div>
                                <h2 className="font-bold text-slate-900 dark:text-slate-100">{clientInfo?.name || 'Select a contact'}</h2>
                                {jobInfo && (
                                    <p className="text-xs text-slate-400 font-medium tracking-wide">Ref: {jobInfo.title}</p>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            {userInfo?.role === 'client' && jobInfo && (
                                <button 
                                    onClick={() => setShowPayment(true)}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-md transition-colors"
                                >
                                    <ShieldCheck size={16} /> Hire Talent
                                </button>
                            )}
                            <Info className="text-slate-400 hover:text-indigo-600 cursor-pointer" />
                        </div>
                    </div>

                    {/* Chat Area */}
                    <div className="flex-1 p-6 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/50 flex flex-col gap-4">
                        {loading ? (
                            <div className="flex justify-center items-center h-full text-slate-400">
                                <Loader2 className="animate-spin mr-2" /> Loading correspondence...
                            </div>
                        ) : messages.length === 0 ? (
                            <div className="flex flex-col justify-center items-center h-full text-slate-400 opacity-60">
                                <MessageSquare size={48} className="mb-4 text-slate-300" />
                                <p className="font-medium tracking-wide">Say hello to {clientInfo?.name || 'them'}!</p>
                            </div>
                        ) : (
                            messages.map((msg, index) => {
                                const isMe = msg.sender === userInfo?._id;
                                return (
                                    <div key={index} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[75%] rounded-2xl px-5 py-3 shadow-sm text-[15px] font-medium leading-relaxed ${
                                            isMe 
                                            ? 'bg-indigo-600 text-white rounded-br-sm' 
                                            : 'bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-sm'
                                        }`}>
                                            {msg.content}
                                            <div className={`text-[10px] mt-1 text-right block uppercase tracking-widest font-bold ${isMe ? 'text-indigo-200' : 'text-slate-400'}`}>
                                                {new Date(msg.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    {clientInfo && (
                        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
                            <form onSubmit={handleSendMessage} className="flex gap-4">
                                <input 
                                    type="text" 
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Type your message..."
                                    className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-700 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 text-slate-900 dark:text-slate-100 font-medium"
                                />
                                <button 
                                    type="submit" 
                                    disabled={!newMessage.trim()}
                                    className="px-8 bg-indigo-600 text-white rounded-2xl flex items-center justify-center hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    <Send size={20} className={newMessage.trim() ? '' : 'opacity-50'} />
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
            
            <PaymentModal 
                isOpen={showPayment} 
                amount={jobInfo?.budget || 'Custom Amount'} 
                onClose={() => setShowPayment(false)} 
                onSuccess={handlePaymentSuccess} 
            />
        </div>
    );
};

export default Messages;
