import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import SuspenseLoader from '../../components/loader/SuspenseLoader'
import PostsListPage from '../../modules/PostsLanding/pages/PostsListPage'
import PostDetailPage from '../../modules/PostsLanding/pages/PostDetailPage'	
import PostLayOut from "../../modules/PostsLanding/Layout"

const PostRouter = () => {
    return (
        <React.Suspense fallback={<SuspenseLoader />}>
            <Routes>
                <Route element={<PostLayOut />}>
                    <Route path="all" element={<PostsListPage />} />
                    <Route path="post-detail/:id" element={<PostDetailPage />} />
                </Route>
                <Route path="*" element={<Navigate replace to="all" />} />
            </Routes>
        </React.Suspense>
    )
}

export default PostRouter
