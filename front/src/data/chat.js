export const users = [
    {
        id: 'user1',
        name: 'Alex Johnson',
        avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150',
        status: 'online',
        lastSeen: new Date(),
    },
    {
        id: 'user2',
        name: 'Samantha Lee',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
        status: 'online',
        lastSeen: new Date(),
    },
    {
        id: 'user3',
        name: 'Michael Chen',
        avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
        status: 'offline',
        lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    },
    {
        id: 'user4',
        name: 'Emma Wilson',
        avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150',
        status: 'online',
        lastSeen: new Date(),
    },
    {
        id: 'user5',
        name: 'James Brown',
        avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150',
        status: 'offline',
        lastSeen: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
    },
    {
        id: 'user6',
        name: 'Olivia Smith',
        avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150',
        status: 'online',
        lastSeen: new Date(),
    },
];

// Mock group chats
export const groups = [
    {
        id: 'group1',
        name: 'Project Alpha Team',
        avatar: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=150',
        members: [users[0], users[1], users[2], users[3]],
        lastMessage: {
            id: 'msg1',
            text: 'Let\'s schedule a meeting for tomorrow',
            sender: users[1],
            timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
            read: false,
        },
        unreadCount: 3,
    },
    {
        id: 'group2',
        name: 'Design Team',
        avatar: 'https://images.pexels.com/photos/7149165/pexels-photo-7149165.jpeg?auto=compress&cs=tinysrgb&w=150',
        members: [users[1], users[3], users[5]],
        lastMessage: {
            id: 'msg2',
            text: 'I\'ve uploaded the new mockups',
            sender: users[3],
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
            read: true,
        },
        unreadCount: 0,
    },
    {
        id: 'group3',
        name: 'Marketing Team',
        avatar: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=150',
        members: [users[0], users[4], users[5]],
        lastMessage: {
            id: 'msg3',
            text: 'Campaign stats look promising!',
            sender: users[4],
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
            read: true,
        },
        unreadCount: 0,
    },
    {
        id: 'group4',
        name: 'Weekend Plans',
        avatar: 'https://images.pexels.com/photos/5764100/pexels-photo-5764100.jpeg?auto=compress&cs=tinysrgb&w=150',
        members: [users[1], users[2], users[3], users[5]],
        lastMessage: {
            id: 'msg4',
            text: 'Who\'s up for hiking on Saturday?',
            sender: users[5],
            timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
            read: false,
        },
        unreadCount: 5,
    },
];

// Mock personal chats
export const personalChats = [
    {
        id: 'chat1',
        participant: users[1],
        lastMessage: {
            id: 'msg5',
            text: 'Can you review my pull request?',
            sender: users[1],
            timestamp: new Date(Date.now() - 45 * 60 * 1000), // 45 minutes ago
            read: false,
        },
        unreadCount: 2,
    },
    {
        id: 'chat2',
        participant: users[2],
        lastMessage: {
            id: 'msg6',
            text: 'I\'ll be working from home today',
            sender: users[0], // current user
            timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
            read: true,
        },
        unreadCount: 0,
    },
    {
        id: 'chat3',
        participant: users[3],
        lastMessage: {
            id: 'msg7',
            text: 'The client loved our presentation!',
            sender: users[3],
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
            read: true,
        },
        unreadCount: 0,
    },
    {
        id: 'chat4',
        participant: users[4],
        lastMessage: {
            id: 'msg8',
            text: 'Are we still meeting for lunch?',
            sender: users[4],
            timestamp: new Date(Date.now() - 20 * 60 * 1000), // 20 minutes ago
            read: false,
        },
        unreadCount: 1,
    },
    {
        id: 'chat5',
        participant: users[5],
        lastMessage: {
            id: 'msg9',
            text: 'Thanks for your help with the project',
            sender: users[0], // current user
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
            read: true,
        },
        unreadCount: 0,
    },
];

// Generate mock message history for a chat
export const generateMockMessages = (chatId) => {
    let sender;
    let receiver;

    // Find the appropriate chat
    const personalChat = personalChats.find(chat => chat.id === chatId);
    const groupChat = groups.find(group => group.id === chatId);

    if (personalChat) {
        sender = users[0]; // current user
        receiver = personalChat.participant;
    } else if (groupChat) {
        const members = groupChat.members;
        return [
            {
                id: 'gmsg1',
                text: 'Good morning everyone!',
                sender: members[0],
                timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
                read: true,
            },
            {
                id: 'gmsg2',
                text: 'Hey! How\'s the project going?',
                sender: members[1],
                timestamp: new Date(Date.now() - 2.5 * 60 * 60 * 1000), // 2.5 hours ago
                read: true,
            },
            {
                id: 'gmsg3',
                text: 'We\'re making good progress. Just need to finalize a few things.',
                sender: members[0],
                timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
                read: true,
            },
            {
                id: 'gmsg4',
                text: 'I\'ve been working on the design. Will share it soon.',
                sender: members[2],
                timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000), // 1.5 hours ago
                read: true,
            },
            {
                id: 'gmsg5',
                text: 'Looking forward to seeing it!',
                sender: members[1],
                timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
                read: true,
            },
            {
                id: 'gmsg6',
                text: 'Should we schedule a meeting to discuss next steps?',
                sender: members[0],
                timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
                read: true,
            },
            {
                id: 'gmsg7',
                text: 'Yes, that would be helpful. How about tomorrow at 10am?',
                sender: members[2],
                timestamp: new Date(Date.now() - 25 * 60 * 1000), // 25 minutes ago
                read: true,
            },
            {
                id: 'gmsg8',
                text: 'Works for me!',
                sender: members[1],
                timestamp: new Date(Date.now() - 20 * 60 * 1000), // 20 minutes ago
                read: true,
            },
            {
                id: 'gmsg9',
                text: 'Great, I\'ll send out a calendar invite.',
                sender: members[0],
                timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
                read: false,
            },
        ];
    } else {
        return [];
    }

    return [
        {
            id: 'pmsg1',
            text: 'Hi there! How are you?',
            sender,
            timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
            read: true,
        },
        {
            id: 'pmsg2',
            text: 'I\'m doing well, thanks! How about you?',
            sender: receiver,
            timestamp: new Date(Date.now() - 3.5 * 60 * 60 * 1000), // 3.5 hours ago
            read: true,
        },
        {
            id: 'pmsg3',
            text: 'Pretty good! Working on that project we discussed.',
            sender,
            timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
            read: true,
        },
        {
            id: 'pmsg4',
            text: 'How\'s it coming along?',
            sender: receiver,
            timestamp: new Date(Date.now() - 2.5 * 60 * 60 * 1000), // 2.5 hours ago
            read: true,
        },
        {
            id: 'pmsg5',
            text: 'Making good progress! Should be done by next week.',
            sender,
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
            read: true,
        },
        {
            id: 'pmsg6',
            text: 'That\'s great to hear. Let me know if you need any help.',
            sender: receiver,
            timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000), // 1.5 hours ago
            read: true,
        },
        {
            id: 'pmsg7',
            text: 'Will do, thanks!',
            sender,
            timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
            read: true,
        },
        {
            id: 'pmsg8',
            text: 'By the way, did you see the email from the client?',
            sender: receiver,
            timestamp: new Date(Date.now() - 45 * 60 * 1000), // 45 minutes ago
            read: false,
        },
        {
            id: 'pmsg9',
            text: 'Not yet, I\'ll check it now.',
            sender,
            timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
            read: false,
        },
    ];
};

// Current user (you)
export const currentUser = users[0];