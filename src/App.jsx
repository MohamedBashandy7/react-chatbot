import { useState } from "react"
import { ChatInput } from "./components/chat/ChatInput"
import { ChatMessages } from "./components/chat/ChatMessages"
import { ChatToggle } from "./components/chat/ChatToggle"

function App() {
    const [messages, setMessages] = useState([
        {
            message: "Hello Chatbot",
            sender: "user",
            id: 1
        },
        {
            message: "Hello Human, how are you?",
            sender: "robot",
            id: 2
        },
        {
            message: "I'm doing well, thanks for asking!",
            sender: "user",
            id: 3
        },
        {
            message: "That's great to hear!",
            sender: "robot",
            id: 4
        }
    ])

    const [isInputOnTop, setIsInputOnTop] = useState(false)

    return (
        <div className="flex flex-col items-center py-10 gap-8 h-screen">
            {isInputOnTop && (
                <>
                    <ChatInput
                        messages={messages}
                        setMessages={setMessages}
                    />
                    <ChatToggle
                        isInputOnTop={isInputOnTop}
                        setIsInputOnTop={setIsInputOnTop}
                    />
                </>
            )}

            <ChatMessages messages={messages} />

            {!isInputOnTop && (
                <>
                    <ChatToggle
                        isInputOnTop={isInputOnTop}
                        setIsInputOnTop={setIsInputOnTop}
                    />
                    <ChatInput
                        messages={messages}
                        setMessages={setMessages}
                    />
                </>
            )}
        </div>
    )
}

export default App
