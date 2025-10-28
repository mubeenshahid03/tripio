import React, { useState, useEffect } from 'react';
import {
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Typography,
  Badge,
  Box,
  IconButton,
  Paper,
  Divider,
  Button,
  Stack
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { formatDistanceToNow } from '../../../utils/dateFormat';
import { PersonalChatAPI } from '../../../axios';

const ChatSidebar = ({ tabValue, onChatSelect, selectedChatId, chats, currentUserId, isPersonal }) => {
  const [pendingRequests, setPendingRequests] = useState([]);
  const [PersonalChatRequests, setPersonalChatRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(false);

  useEffect(() => {
    const fetchPendingRequests = async () => {
      setLoadingRequests(true);
      try {
        const res = await PersonalChatAPI.getAllPendingRequests();
        if (res && res.code == 200) {
          setPendingRequests(res?.data || []);
        }
      } catch (err) {
        setPendingRequests([]);
      } finally {
        setLoadingRequests(false);
      }
    };
    const fetchPersonalChatRequests = async () => {
      try {
        const res = await PersonalChatAPI.GetPersonalChatRequests();

        if (res && res.code === 200) {
          setPersonalChatRequests(res.data || []);
        }
      } catch (err) {
        console.error('Error fetching personal chat requests:', err);
        setPersonalChatRequests([]);}
    };
    fetchPersonalChatRequests();
    fetchPendingRequests();
  }, []);

  // Combine chats and personal chat requests for personal tab
  const processedPersonalChatRequests = PersonalChatRequests.map(req => {
    let participant;
    if (req.sender && req.sender._id === currentUserId) {
      participant = req.receiver;
    } else {
      participant = req.sender;
    }
    return {
      ...req,
      participant,
      messages: req.messages || [],
      unreadCount: 0, // You can adjust this if you have unread logic
    };
  });

  // For personal, use participant for display
  const allPersonalChats = tabValue === 'personal'
      ? chats.map(chat => ({ ...chat, participant: chat.participant }))
      : chats;

  const renderGroups = () => (
    <List sx={{ padding: 0 }}>
      {allPersonalChats.map((group) => (
        <ListItem
          key={group._id}
          sx={{
            cursor: 'pointer',
            backgroundColor: selectedChatId === group._id ? 'action.selected' : 'transparent',
            borderLeft: selectedChatId === group._id ? 4 : 0,
            borderColor: 'primary.main',
            transition: 'all 0.2s',
            '&:hover': {
              backgroundColor: 'action.hover',
            },
          }}
          onClick={() => onChatSelect(group._id)}
        >
          <ListItemAvatar>
            <Badge
              color="error"
              badgeContent={group.unreadCount || 0}
              invisible={!group.unreadCount}
              sx={{
                '& .MuiBadge-badge': {
                  right: 5,
                  top: 5,
                  border: `2px solid white`,
                  padding: '0 4px',
                },
              }}
            >
              {group.group_id?.image ? (
                <Avatar
                  src={`${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${group.group_id?.image}`}
                  alt={group.group_id?.name || ''}
                  sx={{
                    width: 48,
                    height: 48,
                    boxShadow: group.unreadCount > 0 ? 1 : 0
                  }}
                >
                  {group.group_id?.name ? group.group_id.name.charAt(0).toUpperCase() : ''}
                </Avatar>
              ) : (
                <Avatar
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: 'primary.main',
                    color: 'white',
                    fontWeight: 600,
                    fontSize: 22,
                    boxShadow: group.unreadCount > 0 ? 1 : 0
                  }}
                >
                  {group.group_id?.name ? group.group_id.name.charAt(0).toUpperCase() : ''}
                </Avatar>
              )}
            </Badge>
          </ListItemAvatar>
          <ListItemText
            primary={
              <Typography
                variant="subtitle1"
                component="span"
                sx={{
                  fontWeight: group.unreadCount > 0 ? 600 : 400,
                  display: 'block',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {group.group_id?.name}
              </Typography>
            }
            secondary={
              <Typography
                variant="body2"
                component="span"
                sx={{
                  color: group.unreadCount > 0 ? 'text.primary' : 'text.secondary',
                  fontWeight: group.unreadCount > 0 ? 500 : 400,
                  display: 'block',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {group.messages && group.messages.length > 0 ? (
                  <>
                    <Typography
                      component="span"
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        fontWeight: 'normal',
                        mr: 0.5,
                      }}
                    >
                      {`${group.messages[group.messages.length - 1]?.sender?.name?.split(' ')[0] || ''}:`}
                    </Typography>
                    {group.messages[group.messages.length - 1]?.text || ''}
                  </>
                ) : ''}
              </Typography>
            }
            sx={{ ml: 1 }}
          />
          <Typography
            variant="caption"
            sx={{
              color: 'text.secondary',
              fontSize: '0.75rem',
              minWidth: '60px',
              textAlign: 'right',
            }}
          >
            {group.messages && group.messages.length > 0 && group.messages[group.messages.length - 1]?.createdAt ?
              formatDistanceToNow(group.messages[group.messages.length - 1].createdAt) : ''}
          </Typography>
        </ListItem>
      ))}
    </List>
  );

  const renderPersonalChats = () => (
    <List sx={{ padding: 0 }}>
      {allPersonalChats.map((chat) => (
        <ListItem
          key={chat._id}
          sx={{
            cursor: 'pointer',
            backgroundColor: selectedChatId === chat._id ? 'action.selected' : 'transparent',
            borderLeft: selectedChatId === chat._id ? 4 : 0,
            borderColor: 'primary.main',
            transition: 'all 0.2s',
            '&:hover': {
              backgroundColor: 'action.hover',
            },
          }}
          onClick={() => onChatSelect(chat._id)}
        >
          <ListItemAvatar>
            <Badge
              color="error"
              badgeContent={chat.unreadCount || 0}
              invisible={!chat.unreadCount}
              overlap="circular"
              sx={{
                '& .MuiBadge-badge': {
                  right: 5,
                  top: 5,
                  border: `2px solid white`,
                  padding: '0 4px',
                },
              }}
            >
              <Badge
                overlap="circular"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                variant="dot"
                sx={{
                  '& .MuiBadge-badge': {
                    backgroundColor: chat.participant?.status === 'online' ? 'success.main' : 'text.disabled',
                    border: `2px solid white`,
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                  },
                }}
              >
                {chat.participant?.image ? (
                  <Avatar
                    src={chat.participant?.image}
                    alt={chat.participant?.name || ''}
                    sx={{
                      width: 48,
                      height: 48,
                      boxShadow: chat.unreadCount > 0 ? 1 : 0
                    }}
                  >
                    {chat.participant?.name ? chat.participant.name.charAt(0).toUpperCase() : ''}
                  </Avatar>
                ) : (
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: 'primary.main',
                      color: 'white',
                      fontWeight: 600,
                      fontSize: 22,
                      boxShadow: chat.unreadCount > 0 ? 1 : 0
                    }}
                  >
                    {chat.participant?.name ? chat.participant.name.charAt(0).toUpperCase() : ''}
                  </Avatar>
                )}
              </Badge>
            </Badge>
          </ListItemAvatar>
          <ListItemText
            primary={
              <Typography
                variant="subtitle1"
                component="span"
                sx={{
                  fontWeight: chat.unreadCount > 0 ? 600 : 400,
                  display: 'block',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {chat.participant?.name}
              </Typography>
            }
            secondary={
              <Typography
                variant="body2"
                component="span"
                sx={{
                  color: chat.unreadCount > 0 ? 'text.primary' : 'text.secondary',
                  fontWeight: chat.unreadCount > 0 ? 500 : 400,
                  display: 'block',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {chat.messages && chat.messages.length > 0 ? chat.messages[chat.messages.length - 1]?.text : ''}
              </Typography>
            }
            sx={{ ml: 1 }}
          />
          <Typography
            variant="caption"
            sx={{
              color: 'text.secondary',
              fontSize: '0.75rem',
              minWidth: '60px',
              textAlign: 'right',
            }}
          >
            {chat.messages && chat.messages.length > 0 && chat.messages[chat.messages.length - 1]?.createdAt ?
              formatDistanceToNow(chat.messages[chat.messages.length - 1].createdAt) : ''}
          </Typography>
        </ListItem>
      ))}
    </List>
  );

  const handleAcceptRequest = async (requestId) => {
    try {
      await PersonalChatAPI.AcceptRequest({ requestId });
      setPendingRequests((prev) => prev.filter((req) => req._id !== requestId));
    } catch (err) {
      // Optionally handle error
    }
  };

  return (
    <div className="slide-in">
      {/* Remove search input UI, handled by parent */}
      <Divider />
      {tabValue === 'group' ? renderGroups() : renderPersonalChats()}
    </div>
  );
};

export default ChatSidebar;