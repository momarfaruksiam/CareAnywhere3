const STORAGE_KEY = 'careanywhere-chats'

export const getChats = () => {

    try {

        const chats = JSON.parse(
            sessionStorage.getItem(STORAGE_KEY) || '[]'
        )

        return Array.isArray(chats) ? chats : []

    } catch {

        return []

    }
}

export const getChat = id => {

    const chats = getChats()

    return chats.find(chat => chat.id === id)
}

export const saveChat = chat => {

    const chats = getChats()

    const updatedChats = [
        chat,
        ...chats.filter(item => item.id !== chat.id)
    ]

    sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedChats)
    )

    window.dispatchEvent(new Event('chats-updated'))

    return chat
}

export const createMessage = (message, role = 'user') => {

    return {
        id: crypto.randomUUID(),
        role,
        content: [
            {
                type: 'text',
                data: message.trim()
            }
        ]
    }
}

export const createChat = message => {

    const chat = {
        id: crypto.randomUUID(),
        title: message.trim().slice(0, 60),
        updatedAt: new Date().toISOString(),
        conversation: [
            createMessage(message)
        ]
    }

    return saveChat(chat)
}

export const addMessage = (chatId, message) => {

    const chat = getChat(chatId)

    if (!chat) return null

    const updatedChat = {
        ...chat,
        updatedAt: new Date().toISOString(),
        conversation: [
            ...chat.conversation,
            message
        ]
    }

    return saveChat(updatedChat)
}

export const deleteChat = id => {

    const chats = getChats()

    const updatedChats = chats.filter(
        chat => chat.id !== id
    )

    sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedChats)
    )

    window.dispatchEvent(new Event('chats-updated'))
}