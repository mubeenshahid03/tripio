import React, { useState, useRef, useEffect } from 'react';
import {
    Box,
    Typography,
    Avatar,
    TextField,
    IconButton,
    Paper,
    Divider,
    Chip,
    AvatarGroup,
    Badge
} from '@mui/material';
import { Send as SendIcon, MoreVert as MoreVertIcon, EmojiEmotions as EmojiIcon, AttachFile as AttachFileIcon } from '@mui/icons-material';
import MessageBubble from './MessageBubble';
import { useSelector } from 'react-redux';
import { io } from 'socket.io-client';

const socket = io('http://localhost:8004');

const ChatContent = ({ chatId, chatType, chat, isPersonal, currentUserId }) => {
    const [messages, setMessages] = useState(chat?.messages || []);
    const currentUser = useSelector((state) => state.auth.user);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef(null);

    // --- Dynamic participant logic for personal chat ---
    let participant = null;
    if ((chatType === 'personal' || isPersonal) && chat) {
        if (chat.participant) {
            participant = chat.participant;
        } else if (chat.sender && chat.receiver) {
            participant = chat.sender._id === (currentUserId || currentUser?._id) ? chat.receiver : chat.sender;
        }
    }

    useEffect(() => {
        if (chatType === 'group' && chat?.group_id?._id) {
            socket.emit('join_room', { userId: currentUser?._id, roomId: chat.group_id._id });
        } else if ((chatType === 'personal' || isPersonal) && chat?._id) {
            socket.emit('join_room', { userId: currentUser?._id, roomId: chat._id });
        }
        return () => {
            if (socket && chatId) {
                socket.emit('leave_room', { userId: currentUser?._id, roomId: chatType === 'group' ? chat?.group_id?._id : chat?._id });
            }
        };
    }, [chatId, chatType, chat, currentUser?._id, isPersonal]);

    useEffect(() => {
        const normalizedMessages = (chat?.messages || []).map(msg => ({
            ...msg,
            timestamp: msg.timestamp ? new Date(msg.timestamp) : (msg.createdAt ? new Date(msg.createdAt) : new Date()),
            createdAt: msg.createdAt ? new Date(msg.createdAt) : undefined,
        }));
        setMessages(normalizedMessages);
        setTimeout(() => {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    }, [chatId, chat]);

    useEffect(() => {
        if (!socket) return;
        const handleReceiveMessage = ({ roomId, message }) => {
            if ((chatType === 'group' && roomId === chat?.group_id?._id) || (chatType === 'personal' && roomId === chat?._id)) {
                const normalizedMessage = {
                    ...message,
                    timestamp: message.timestamp ? new Date(message.timestamp) : (message.createdAt ? new Date(message.createdAt) : new Date()),
                    createdAt: message.createdAt ? new Date(message.createdAt) : undefined,
                };
                setMessages((prev) => [...prev, normalizedMessage]);
                if (chatType === 'personal') {
                    console.log('Personal message received:', normalizedMessage);
                }
            }
        };
        socket.on('receive_message', handleReceiveMessage);
        // Personal message receive event
        const handlePersonalMessageReceived = (data) => {
            const normalizedMessage = {
                ...data,
                sender: { _id: data.from },
                timestamp: data.timestamp ? new Date(data.timestamp) : new Date(),
            };
            setMessages((prev) => [...prev, normalizedMessage]);
            console.log('Personal message received (socket):', normalizedMessage);
        };
        socket.on('personal_message_received', handlePersonalMessageReceived);
        return () => {
            socket.off('receive_message', handleReceiveMessage);
            socket.off('personal_message_received', handlePersonalMessageReceived);
        };
    }, [chatId, chatType, chat]);

    const handleMessageChange = (event) => {
        setNewMessage(event.target.value);
    };

    const handleSendMessage = () => {
        if (newMessage.trim() === '') return;
        const msgContent = newMessage;
        const sender = { _id: currentUser?._id, name: currentUser?.name, image: currentUser?.image };
        setNewMessage('');
        setTimeout(() => {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        if (socket) {
            if (chatType === 'group') {
                socket.emit('send_message', {
                    roomId: chat?.group_id?._id,
                    userId: currentUser?._id,
                    content: msgContent,
                    sender,
                });
                console.log('Group message sent:', msgContent);
            } else {
                // For personal, use dedicated event
                // Optimistically add the message to the sender's UI
                const optimisticMessage = {
                    _id: Date.now().toString(), // temp id
                    content: msgContent,
                    sender: sender,
                    receiver: participant,
                    timestamp: new Date(),
                    createdAt: new Date(),
                };
                setMessages((prev) => [...prev, optimisticMessage]);
                socket.emit('personal_message', {
                    senderId: currentUser?._id,
                    receiverId: participant?._id,
                    content: msgContent
                });
                console.log('Personal message sent:', msgContent, 'to', participant?._id);
            }
        }
    };

    const handleKeyPress = (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handleSendMessage();
        }
    };

    if (!chat) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    bgcolor: 'background.paper'
                }}
            >
                <Typography variant="h6">Chat not found</Typography>
            </Box>
        );
    }

    const chatName = chatType === 'group'
        ? chat.group_id?.name || 'Group'
        : participant?.name || 'Personal';

    const chatAvatar = chatType === 'group'
        ? chat.group_id?.image || ''
        : participant?.image || '';

    const chatStatus = (chatType === 'personal' || isPersonal)
        ? participant?.status
        : undefined;

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                bgcolor: 'background.paper',
                overflow: 'hidden',
                width: '100%',
            }}
        >
            {/* Chat header */}
            <Paper
                elevation={1}
                sx={{
                    p: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    borderRadius: 0,
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    zIndex: 10
                }}
            >
                {chatType === 'group' ? (
                    <AvatarGroup
                        max={3}
                        sx={{
                            '& .MuiAvatar-root': { width: 38, height: 38, fontSize: '1rem' },
                            mr: 2
                        }}
                    >
                        <Avatar
                            alt={chatName}
                            src={chat.group_id?.image ? `${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${chat.group_id?.image}` : undefined}
                        >
                            {!chat.group_id?.image && chatName.charAt(0)}
                        </Avatar>
                        {chat.participants?.map(member => (
                            <Avatar
                                key={member._id}
                                alt={member.name}
                                src={member.image ? `${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${member.image}` : undefined}
                            >
                                {!member.image && member.name?.charAt(0)}
                            </Avatar>
                        ))}
                    </AvatarGroup>
                ) : (
                    <Badge
                        overlap="circular"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        variant="dot"
                        sx={{
                            mr: 2,
                            '& .MuiBadge-badge': {
                                backgroundColor: chatStatus === 'online' ? 'success.main' : 'text.disabled',
                                border: `2px solid white`,
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                            },
                        }}
                    >
                        <Avatar
                            alt={chatName}
                            src={participant?.image ? `${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${participant?.image}` : undefined}
                            sx={{ width: 42, height: 42 }}
                        >
                            {!participant?.image && chatName.charAt(0)}
                        </Avatar>
                    </Badge>
                )}
                <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 500, lineHeight: 1.2 }}>
                        {chatName}
                    </Typography>
                    {chatType === 'group' ? (
                        <Typography variant="caption" color="text.secondary">
                            {chat.participants?.length || 0} members
                        </Typography>
                    ) : (
                        <Typography variant="caption" color="text.secondary">
                            {chatStatus === 'online' ? 'Online' : 'Offline'}
                        </Typography>
                    )}
                </Box>
                <IconButton>
                    <MoreVertIcon />
                </IconButton>
            </Paper>

            <Box
                sx={{
                    p: 2,
                    flexGrow: 1,
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.5,
                    bgcolor: (theme) => theme.palette.mode === 'light' ? '#F5F7FB' : theme.palette.background.default
                }}
            >
                <Box sx={{ py: 1 }}>
                    <Chip
                        label={`${chatType === 'group' ? 'Group' : 'Chat'} created on ${chat.createdAt ? new Date(chat.createdAt).toLocaleDateString() : new Date().toLocaleDateString()}`}
                        size="small"
                        sx={{
                            mx: 'auto',
                            display: 'flex',
                            backgroundColor: 'transparent',
                            fontSize: '0.75rem',
                            color: 'text.secondary'
                        }}
                    />
                </Box>

                {messages.length === 0 ? (
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 6, color: 'text.secondary' }}>
                        <Typography variant="body1" sx={{ fontWeight: 500, mb: 1 }}>
                            No messages yet
                        </Typography>
                        <Typography variant="body2">
                            Be the first to say hello and start the conversation!
                        </Typography>
                    </Box>
                ) : (
                    messages.map((message, index) => (
                        <MessageBubble
                            key={message._id}
                            message={message}
                            isCurrentUser={message.sender?._id == currentUser?._id}
                            showAvatar={index === 0 || messages[index - 1].sender?._id !== message.sender?._id}
                        />
                    ))
                )}

                <div ref={messagesEndRef} />
            </Box>

            <Divider />
            <Box
                sx={{
                    p: 2,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1
                }}
            >
                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={handleMessageChange}
                    onKeyPress={handleKeyPress}
                    multiline
                    maxRows={4}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            borderRadius: 2.5,
                            backgroundColor: 'background.default',
                            '&:hover fieldset': {
                                borderColor: 'primary.light',
                            },
                        },
                    }}
                />

                <IconButton
                    color="primary"
                    onClick={handleSendMessage}
                    disabled={newMessage.trim() === ''}
                    sx={{
                        bgcolor: newMessage.trim() !== '' ? 'primary.main' : 'action.disabledBackground',
                        color: newMessage.trim() !== '' ? 'white' : 'text.disabled',
                        '&:hover': {
                            bgcolor: newMessage.trim() !== '' ? 'primary.dark' : 'action.disabledBackground',
                        },
                        transition: 'all 0.2s',
                    }}
                >
                    <SendIcon />
                </IconButton>
            </Box>
        </Box>
    );
};

export default ChatContent;