import React, { useState, useEffect } from 'react'
import { CiSettings } from "react-icons/ci";
import { FiUser, FiTrash2 } from 'react-icons/fi';
import { IoInformationCircleOutline } from "react-icons/io5";
import { IoMdSearch } from "react-icons/io";
import { useNavigate, useMatch } from 'react-router-dom';
import { getChats, deleteChat } from '../utils/chatStorage';

export default function SideMenu({ className }) {

    const [chats, setChats] = useState(getChats)
    const [search, setSearch] = useState('')

    const navigate = useNavigate()
    const match = useMatch('/c/:conversationId')
    const activeId = match?.params.conversationId

    const removeChat = id => {

        deleteChat(id)

        setChats(prev => prev.filter(chat => chat.id !== id))

        if (activeId === id)
            navigate('/')
    }

    useEffect(() => {

        const updateChats = () => {
            setChats(getChats())
        }

        window.addEventListener('chats-updated', updateChats)

        return () => {
            window.removeEventListener('chats-updated', updateChats)
        }

    }, [])

    const filteredChats = chats.filter(chat =>
        chat.title.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <section className={className}>
            <div className='flex flex-col justify-between h-full p-2 text-sm'>
                <div className='space-y-2'>
                    <button
                        onClick={() => navigate('/')}
                        className='text-center text-lg font-bold w-full bg-card text-bg rounded p-1'
                    >
                        + New Chat
                    </button>
                    <div className='border-2 border-border rounded flex items-center'>
                        <input
                            type="text"
                            placeholder='Search conversations'
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className='p-2 w-full outline-none'
                        />
                        <button className='p-1'>
                            <IoMdSearch size={25} />
                        </button>
                    </div>
                </div>

                <div className='flex-1 py-2 overflow-y-auto select-none'>
                    {
                        filteredChats.length === 0
                            ? search
                                ? 'No matching conversations'
                                : 'No conversations yet'
                            : filteredChats.map(chat => (
                                <div
                                    key={chat.id}
                                    className={`flex items-center justify-between rounded p-2 ${activeId === chat.id ? 'bg-card' : ''
                                        }`}
                                >
                                    <button
                                        onClick={() => navigate(`/c/${chat.id}`)}
                                        className='flex-1 text-start truncate'
                                    >
                                        {chat.title}
                                    </button>

                                    <button
                                        onClick={() => removeChat(chat.id)}
                                        className='p-1'
                                        aria-label='Delete conversation'
                                    >
                                        <FiTrash2 size={16} />
                                    </button>
                                </div>
                            ))
                    }
                </div>

                <ul className='border-t border-border font-medium space-y-4 pt-4'>
                    <li className='flex gap-2 items-center'>
                        <CiSettings size={25} />
                        <p>Settings</p>
                    </li>
                    <li className='flex gap-2 items-center'>
                        <IoInformationCircleOutline size={25} />
                        <p>About CareAnywhere</p>
                    </li>
                    <li className='flex gap-2 items-center  border-t-2 border-border pt-4'>
                        <FiUser size={25} />
                        <p className='font-semibold'>MD. Omar Faruk</p>
                    </li>
                </ul>
            </div>
        </section>
    )
}