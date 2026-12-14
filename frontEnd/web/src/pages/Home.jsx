import React, { useEffect, useState } from 'react'
import { CiImageOn } from 'react-icons/ci'
import { FiUpload } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { createChat } from '../utils/chatStorage'



import { loadModel } from '../utils/ai'


export default function Home() {
    const [modelStatus, setModelStatus] = useState('Initializing...')
    const [modelProgress, setModelProgress] = useState(0)

    const [message, setMessage] = useState('')

    const navigate = useNavigate()

    const sendMessage = e => {

        e.preventDefault()

        if (!message.trim()) return

        const chat = createChat(message)

        setMessage('')

        navigate(`/c/${chat.id}`)
    }

    useEffect(() => {

        const initializeModel = async () => {

            try {

                setModelStatus('Loading AI model...')

                await loadModel(progress => {

                    if (progress.status === 'progress') {

                        setModelStatus(`Downloading ${progress.file}`)

                        setModelProgress(
                            Math.round(progress.progress)
                        )
                    }
                })

                setModelProgress(100)

                setModelStatus('AI model is ready')

            } catch (error) {

                setModelStatus(
                    `Model loading failed: ${error.message || String(error)}`
                )

                console.error(error)
            }
        }

        initializeModel()

    }, [])

    return (
        <section className='w-full flex flex-1 justify-center items-center p-2'>

            <div className='w-full container text-center flex flex-col gap-10'>

                <h1 className='text-2xl font-semibold'>
                    Hi! How can I help you today?
                </h1>
                <div className='space-y-2 text-sm'>

                    <p>{modelStatus}</p>

                    <div className='w-full h-2 bg-card rounded-full overflow-hidden'>

                        <div
                            className='h-full bg-main transition-all'
                            style={{ width: `${modelProgress}%` }}
                        />

                    </div>

                    <p>{modelProgress}%</p>

                </div>

                <form
                    onSubmit={sendMessage}
                    className='border-2 border-border p-4 rounded-lg mt-auto'
                >

                    <div className='preview text-sm hidden'>
                        hello
                    </div>

                    <input
                        type='text'
                        placeholder='Ask any problem...'
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                        className='py-2 outline-0 text-start w-full'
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
                            disabled={!message.trim()}
                            className='flex items-center gap-1 bg-main p-2 rounded-lg text-white font-semibold disabled:opacity-50'
                        >
                            <FiUpload size={20} />
                            <span>Send</span>
                        </button>

                    </div>

                </form>

            </div>

        </section>
    )
}