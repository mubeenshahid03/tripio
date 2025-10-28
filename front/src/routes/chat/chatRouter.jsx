import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import SuspenseLoader from '../../components/loader/SuspenseLoader'
import ChatPage from '../../modules/chat/pages/ChatPage'

const ChatRouter = () => {
    return (
        <React.Suspense fallback={<SuspenseLoader />}>
            <Routes>
                <Route path="all" element={<ChatPage />} />,
                <Route path="*" element={<Navigate replace to="chat" />} />
            </Routes>
        </React.Suspense>
    )
}

export default ChatRouter
