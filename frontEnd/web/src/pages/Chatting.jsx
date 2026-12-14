import React, { useEffect, useState, useRef } from 'react'
import { CiImageOn } from 'react-icons/ci'
import { FiUpload } from 'react-icons/fi'
import { useParams, useNavigate } from 'react-router-dom'

import {
    getChat,
    createMessage,
    addMessage
} from '../utils/chatStorage'

import { generateReply } from '../utils/ai'

export default function Chatting() {

    const requestedMessages = useRef(new Set())

    const { conversationId } = useParams()

    const navigate = useNavigate()

    const [message, setMessage] = useState('')
    const [chat, setChat] = useState(() => getChat(conversationId))
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {

        const savedChat = getChat(conversationId)

        if (!savedChat) {
            navigate('/', { replace: true })
            return
        }

        setChat(savedChat)
        setMessage('')
        setError('')

    }, [conversationId, navigate])

    const getAIReply = async currentChat => {

        setLoading(true)
        setError('')

        try {

            const response = await generateReply(
                currentChat.conversation
            )

            if (typeof response !== 'string' || !response.trim()) {
                throw new Error('AI returned an empty or invalid response')
            }

            const assistantMessage = {
                id: crypto.randomUUID(),
                role: 'assistant',
                content: [
                    {
                        type: 'markdown',
                        data: response
                    }
                ]
            }

            const updatedChat = addMessage(
                currentChat.id,
                assistantMessage
            )

            if (updatedChat)
                setChat(prev =>
                    prev?.id === currentChat.id ? updatedChat : prev
                )

        } catch (error) {

            console.error('AI generation failed:', error)

            setError(error.message || 'Failed to generate AI reply')

        } finally {

            setLoading(false)
        }
    }

    useEffect(() => {

        if (!chat || chat.id !== conversationId || loading) return

        const lastMessage = chat.conversation.at(-1)

        if (
            lastMessage?.role === 'user' &&
            !requestedMessages.current.has(lastMessage.id)
        ) {

            requestedMessages.current.add(lastMessage.id)

            getAIReply(chat)
        }

    }, [chat, conversationId, loading])

    const sendMessage = e => {

        e.preventDefault()

        if (!message.trim() || loading) return

        const newMessage = createMessage(message)

        const updatedChat = addMessage(
            conversationId,
            newMessage
        )

        if (!updatedChat) return

        setChat(updatedChat)

        setMessage('')
    }

    if (!chat || chat.id !== conversationId) return null

    return (
        <section className='w-full container mx-auto flex flex-1 min-h-0 min-w-0 flex-col overflow-hidden gap-2 p-2'>

            {/* Conversation */}

            <div className='flex-1 min-h-0 overflow-y-auto'>
                <div className='space-y-4 '>

                    {
                        chat.conversation.map(item => (

                            <div
                                key={item.id}
                                className={`flex ${item.role === 'user'
                                    ? 'justify-end'
                                    : 'justify-start'
                                    }`}
                            >

                                <div className={`p-3 rounded-xl max-w-[85%] wrap-break-word whitespace-pre-wrap ${item.role === 'user'
                                    ? 'bg-card border border-border'
                                    : 'w-full'
                                    }`}>

                                    {
                                        item.content.map((block, index) => (

                                            <div key={index}>
                                                {
                                                    ['text', 'markdown'].includes(block.type)
                                                        ? block.data
                                                        : null
                                                }
                                            </div>

                                        ))
                                    }

                                </div>

                            </div>

                        ))
                    }

                    {
                        loading && (
                            <p className='text-sm text-subtext animate-pulse'>
                                Thinking...
                            </p>
                        )
                    }

                    {
                        error && (
                            <p className='text-sm text-red-500'>
                                {error}
                            </p>
                        )
                    }

                </div>
            </div>

            {/* Message Input */}

            <form
                className='w-full shrink-0 border-2 border-border p-4 rounded-lg'
                onSubmit={sendMessage}
            >

                <div className='preview text-sm hidden'>
                    hello
                </div>

                <input
                    type='text'
                    placeholder='Ask any problem...'
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    className='w-full py-2 outline-0'
                />

                <div className='flex justify-between pt-2 text-sm'>

                    <button
                        type='button'
                        className='flex items-center gap-1 bg-card p-2 rounded-lg text-text font-semibold'
                    >
                        <CiImageOn size={20} />
                        <span>Attach an image</span>
                    </button>

                    <button
                        type='submit'
                        disabled={loading || !message.trim()}
                        className='flex items-center gap-1 bg-main p-2 rounded-lg text-white font-semibold disabled:opacity-50'
                    >
                        <FiUpload size={20} />
                        <span>Send</span>
                    </button>

                </div>

            </form>

        </section>
    )
}
