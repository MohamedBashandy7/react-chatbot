import { useState } from "react"
import { Chatbot } from "supersimpledev"
export function ChatInput({ messages, setMessages }) {
    const [inputMessage, setInputMessage] = useState("")
    function saveInputMessage(event) {
        setInputMessage(event.target.value)
    }
    function sendInputMessage() {
        const newChatMessages = [
            ...messages,
            {
                message: inputMessage,
                sender: "user",
                id: crypto.randomUUID()
            }
        ]
        setMessages(newChatMessages)
        setInputMessage("")
        const chatbot = Chatbot.getResponse(inputMessage)
        setMessages([
            ...newChatMessages,
            {
                message: chatbot,
                sender: "robot",
                id: crypto.randomUUID()
            }
        ])
    }
    return (
        <div className="flex gap-2 w-full max-w-2xl">
            <input
                type="text"
                placeholder="Send a message to the chatbot..."
                size="30"
                onChange={saveInputMessage}
                value={inputMessage}
                className="border border-gray-300 rounded-lg px-4 py-2 flex-grow"
            />

            <button
                className="bg-green-700 text-white px-4 py-2 rounded-lg"
                onClick={sendInputMessage}>
                Send
            </button>
        </div>
    )
}
