import React, { useState, useEffect, useCallback, useRef, useContext } from 'react';
import { GeneralContext } from '../../context/GeneralContext';
import api from '../../api/axios';
import './FloatingChat.css';

const FloatingChat = ({ projectId, isFreelancer = false }) => {
    const { socket } = useContext(GeneralContext);
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [chats, setChats] = useState(null);
    const [unreadCount, setUnreadCount] = useState(0);
    const [lastReadTimestamp, setLastReadTimestamp] = useState(null);
    const messagesEndRef = useRef(null);
    const userId = localStorage.getItem('userId');

    const scrollToBottom = (behavior = 'smooth') => {
        messagesEndRef.current?.scrollIntoView({ behavior });
    };

    const fetchChats = useCallback(async () => {
        try {
            const response = await api.get(`/fetch-chats/${projectId}`);
            setChats(response.data);

            // Calculate unread messages based on last read timestamp
            if (response.data?.messages && lastReadTimestamp) {
                const unread = response.data.messages.filter(
                    msg => new Date(msg.time) > new Date(lastReadTimestamp) && msg.senderId !== userId
                ).length;
                setUnreadCount(unread);
            }
        } catch (err) {
            console.log(err);
        }
    }, [projectId, lastReadTimestamp, userId]);

    const joinSocketRoom = useCallback(() => {
        if (isFreelancer) {
            socket.emit("join-chat-room", { projectId, freelancerId: userId });
        } else {
            socket.emit("join-chat-room-client", { projectId });
        }
    }, [socket, projectId, userId, isFreelancer]);

    useEffect(() => {
        if (projectId) {
            joinSocketRoom();
            fetchChats();

            // Initialize last read timestamp from storage
            const stored = localStorage.getItem(`chat_read_${projectId}`);
            if (stored) {
                setLastReadTimestamp(stored);
            } else {
                const initial = new Date().toISOString();
                setLastReadTimestamp(initial);
                localStorage.setItem(`chat_read_${projectId}`, initial);
            }
        }
    }, [projectId, joinSocketRoom, fetchChats]);

    useEffect(() => {
        socket.on("message-from-user", () => {
            fetchChats();
            if (!isOpen) {
                setUnreadCount(prev => prev + 1);
            }
        });
        socket.on("messages-updated", (data) => {
            if (data.chats) setChats(data.chats);
        });
        return () => {
            socket.off("message-from-user");
            socket.off("messages-updated");
        };
    }, [socket, fetchChats, isOpen]);

    useEffect(() => {
        if (isOpen && chats?.messages) {
            scrollToBottom();
            // Mark messages as read when panel is open
            const now = new Date().toISOString();
            localStorage.setItem(`chat_read_${projectId}`, now);
            setLastReadTimestamp(now);
            setUnreadCount(0);
        }
    }, [isOpen, chats?.messages?.length, projectId]);

    const handleSend = () => {
        if (!message.trim()) return;
        socket.emit("new-message", {
            projectId,
            senderId: userId,
            message,
            time: new Date()
        });
        setMessage('');
        // Optimistic UI update could go here, but fetchChats via socket is fast
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const toggleChat = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            <button
                className={`floating-chat-btn ${isOpen ? 'active' : ''}`}
                onClick={toggleChat}
                aria-label="Toggle collaboration chat"
            >
                {isOpen ? (
                    <svg viewBox="0 0 24 24" width="28" height="28">
                        <path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                    </svg>
                ) : (
                    <svg viewBox="0 0 24 24" width="28" height="28">
                        <path fill="currentColor" d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
                    </svg>
                )}
                {unreadCount > 0 && !isOpen && (
                    <span className="unread-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>
                )}
            </button>

            <div className={`floating-chat-panel ${isOpen ? 'open' : ''}`}>
                <div className="chat-panel-header">
                    <div className="header-info">
                        <h4>Collaboration Chat</h4>
                        <span className="online-indicator">Active Channel</span>
                    </div>
                    <button className="close-btn" onClick={toggleChat} title="Minimize">
                        <svg viewBox="0 0 24 24" width="20" height="20">
                            <path fill="currentColor" d="M19 13H5v-2h14v2z" />
                        </svg>
                    </button>
                </div>

                <div className="chat-panel-messages">
                    {chats?.messages?.length > 0 ? (
                        chats.messages.map((msg, index) => {
                            const isMine = msg.senderId === userId;
                            // A message is from "Client" if:
                            // 1. We are NOT isFreelancer (on client page) and it's isMine
                            // 2. We ARE isFreelancer (on freelancer page) and it's NOT isMine
                            const isClientMsg = !isFreelancer ? isMine : !isMine;

                            return (
                                <div
                                    key={index}
                                    className={`chat-bubble ${isMine ? 'mine' : 'theirs'} ${isClientMsg ? 'client' : 'freelancer'}`}
                                >
                                    <div className="bubble-content">
                                        <span className="sender-label">
                                            {isClientMsg ? (
                                                <><span className="role-dot" style={{ color: '#3b82f6' }}>●</span> Client</>
                                            ) : (
                                                <><span className="role-dot" style={{ color: 'var(--accent-lime)' }}>●</span> Freelancer</>
                                            )}
                                        </span>
                                        <p>{msg.text}</p>
                                        <span className="msg-time">
                                            {new Date(msg.time).toLocaleTimeString([], {
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </span>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="no-messages">
                            <svg viewBox="0 0 24 24" width="48" height="48" style={{ opacity: 0.1, marginBottom: '1rem' }}>
                                <path fill="currentColor" d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-5H6V7h12v2z" />
                            </svg>
                            <p>No messages in this workspace yet. Start the synchronization!</p>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="chat-panel-input">
                    <input
                        type="text"
                        placeholder="Push a message..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />
                    <button className="send-btn" onClick={handleSend} disabled={!message.trim()}>
                        <svg viewBox="0 0 24 24" width="20" height="20">
                            <path fill="currentColor" d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                        </svg>
                    </button>
                </div>
            </div>

            {isOpen && <div className="chat-overlay" onClick={toggleChat} />}
        </>
    );
};

export default FloatingChat;
