import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from '../layouts/Layout'
import Home from '../pages/Home'
import Chatting from '../pages/Chatting'

export const routes = createBrowserRouter([{
    path: '/',
    element: <Layout />,
    children: [
        {
            index: true,
            element: <Home />
        },
        {
            path: '/c/:conversationId',
            element: <Chatting />
        }
    ]
}])
