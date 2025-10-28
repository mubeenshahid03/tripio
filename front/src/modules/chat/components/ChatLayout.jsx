import React, { useEffect, useState } from 'react';
import {
    Box,
    Drawer,
    AppBar,
    Toolbar,
    Typography,
    IconButton,
    Tabs,
    Tab,
    useMediaQuery,
    useTheme,
    Paper
} from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import ChatSidebar from "../../../components/layouts/chats/ChatSidebar"
import ChatContent from "./ChatContent"
import { ChatAPI, PersonalChatAPI } from '../../../axios';
import { useSelector } from 'react-redux';
const drawerWidth = 320;

const ChatLayout = ({ isMobile }) => {
    const theme = useTheme();
    const userId = useSelector(state => state.auth?.user._id);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [tabValue, setTabValue] = useState('group');
    const [selectedChatId, setSelectedChatId] = useState(null);
    const [selectedChat, setSelectedChat] = useState({
        personal: [],
        group: []
    });
    const [selectedChatObj, setSelectedChatObj] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentUserId, setCurrentUserId] = useState(null);

    useEffect(() => {

        const fetcPersonalChats = async () => {
            try {
                const response = await PersonalChatAPI.GetPersonalChatRequests();
                if (response && response.code === 200 && response.data) {
                    const personalChats = response.data;
                    const normalizedPersonal = (personalChats || []).map(chat => {
                        let participant = null;
                        if (chat.sender && chat.receiver) {
                            participant = chat.sender._id === userId ? chat.receiver : chat.sender;
                        }
                        return { ...chat, participant };
                    });
                    console.log('Normalized Personal Chats:', normalizedPersonal);
                    
                    setSelectedChat(prev => ({
                        ...prev,
                        personal: normalizedPersonal
                    }));
                }
            } catch (error) {
                console.error('Error fetching personal chats:', error);
            }
        };

        const fetchJoinedRooms = async () => {
            try {
                const response = await ChatAPI.getJoinedRoomByUser();
                if (response && response.code === 200 && response.data) {
                    let userId = null;
                    try {
                        const user = JSON.parse(localStorage.getItem('user'));
                        userId = user?._id;
                    } catch { }
                    setCurrentUserId(userId);
                    const { personalChats, groups } = response.data;
                    const normalizedPersonal = (personalChats || []).map(chat => {
                        let participant = null;
                        if (chat.sender && chat.receiver) {
                            participant = chat.sender._id === userId ? chat.receiver : chat.sender;
                        }
                        return { ...chat, participant };
                    });
                    setSelectedChat({
                        personal: normalizedPersonal,
                        group: groups
                    });
                }
            } catch (error) {
                console.error('Error fetching joined rooms:', error);
            }
        };
        fetchJoinedRooms();
        fetcPersonalChats();

    }, []);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleTabChange = (_event, newValue) => {
        setTabValue(newValue);
        const chatList = selectedChat[newValue] || [];

        if (chatList.length > 0) {
            setSelectedChatId(chatList[0]._id);
            setSelectedChatObj(chatList[0]);
        } else {
            setSelectedChatId(null);
            setSelectedChatObj(null);
        }
    };


    const handleChatSelect = (chatId) => {
        setSelectedChatId(chatId);
        const chatList = selectedChat[tabValue] || [];
        const chatObj = chatList.find(c => c._id === chatId);
        setSelectedChatObj(chatObj || null);
        if (isMobile) {
            setMobileOpen(false);
        }
    };

    const filteredChats = {
        personal: selectedChat.personal.filter(chat => chat.participant?.name?.toLowerCase().includes(searchTerm.toLowerCase())),
        group: selectedChat.group.filter(chat => chat.group_id?.name?.toLowerCase().includes(searchTerm.toLowerCase())),
    };

    // Select first chat by default or when filtered list changes
    useEffect(() => {
        const chatList = filteredChats[tabValue];
        if (chatList.length > 0) {
            setSelectedChatId(chatList[0]._id);
            setSelectedChatObj(chatList[0]);
        } else {
            setSelectedChatId(null);
            setSelectedChatObj(null);
        }
    }, [tabValue, searchTerm, selectedChat.personal, selectedChat.group]);


    return (
        <Box sx={{ display: 'flex', height: '100%', overflow: 'hidden', width: '100%' }}>
            <AppBar
                position="fixed"
                sx={{
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    ml: { md: `${drawerWidth}px` },
                    boxShadow: 1,
                    bgcolor: 'background.paper',
                    color: 'text.primary'
                }}
            >
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ mr: 2, display: { md: 'none' } }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
                        Messenger
                    </Typography>
                </Toolbar>
            </AppBar>

            <Box
                component="nav"
                sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
            >
                <Drawer
                    variant={isMobile ? 'temporary' : 'permanent'}
                    open={isMobile ? mobileOpen : true}
                    onClose={handleDrawerToggle}
                    ModalProps={{
                        keepMounted: true,
                    }}
                    sx={{
                        '& .MuiDrawer-paper': {
                            boxSizing: 'border-box',
                            width: drawerWidth,
                            borderRight: '1px solid',
                            borderColor: 'divider'
                        },
                    }}
                >
                    <Toolbar sx={{ justifyContent: 'center', borderBottom: '1px solid', borderColor: 'divider' }}>
                        <Tabs
                            value={tabValue}
                            onChange={handleTabChange}
                            variant="fullWidth"
                            sx={{ width: '100%' }}
                        >
                            <Tab
                                label="Groups"
                                value="group"
                                sx={{
                                    fontSize: '0.9rem',
                                    fontWeight: 'medium',
                                    transition: 'all 0.2s',
                                }}
                            />
                            <Tab
                                label="Personal"
                                value="personal"
                                sx={{
                                    fontSize: '0.9rem',
                                    fontWeight: 'medium',
                                    transition: 'all 0.2s',
                                }}
                            />
                        </Tabs>
                    </Toolbar>
                    {/* Search input */}
                    <Box sx={{ p: 2, pt: 1 }}>
                        <input
                            type="text"
                            placeholder={`Search ${tabValue === 'group' ? 'groups' : 'chats'}...`}
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ccc', marginBottom: 8 }}
                        />
                    </Box>
                    <Box sx={{ overflow: 'auto', height: '100%' }}>
                        <ChatSidebar
                            tabValue={tabValue}
                            onChatSelect={handleChatSelect}
                            selectedChatId={selectedChatId}
                            chats={filteredChats[tabValue] || []}
                            currentUserId={currentUserId}
                            isPersonal={tabValue === 'personal'}
                        />
                    </Box>
                </Drawer>
            </Box>

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 0,
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    bgcolor: 'background.default',
                }}
            >
                <Toolbar />
                <Paper
                    elevation={0}
                    sx={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: 0,
                        overflow: 'hidden'
                    }}
                >
                    {selectedChatId && selectedChatObj ? (
                        <ChatContent chatId={selectedChatId} chatType={tabValue} chat={selectedChatObj} isPersonal={tabValue === 'personal'} currentUserId={currentUserId} />
                    ) : (
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: '100%',
                                bgcolor: 'background.paper',
                                p: 3,
                                color: 'text.secondary'
                            }}
                        >
                            <Typography variant="h6">
                                Select a chat to start messaging
                            </Typography>
                        </Box>
                    )}

                </Paper>
            </Box>
        </Box>
    );
};

export default ChatLayout;