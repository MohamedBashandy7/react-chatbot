import { useRef, useEffect } from "react"
function Messages({ message, sender }) {
    return (
        <div
            className={`flex gap-2 items-center w-full max-w-2xl ${sender === "user" ? "justify-end" : "justify-start"}`}>
            {sender === "user" && (
                <p className="bg-[rgb(238,238,238)] rounded-lg py-2 px-4 max-w-[400px]">
                    {message}
                </p>
            )}

            <img
                src={sender === "user" ? "/imgs/user.png" : "/imgs/robot.png"}
                className="w-12 h-12"
                alt={sender}
            />
            {sender === "robot" && (
                <p className="bg-[rgb(238,238,238)] rounded-lg py-2 px-4 max-w-[400px]">
                    {message}
                </p>
            )}
        </div>
    )
}
export function ChatMessages({ messages }) {
    const chatMessagesRef = useRef()
    useEffect(() => {
        chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight
    }, [messages])
    return (
        <div
            className="flex flex-col gap-2 w-full max-w-2xl flex-grow mb-4 overflow-auto"
            style={{ scrollbarWidth: "none" }}
            ref={chatMessagesRef}>
            {messages.map((message) => {
                return (
                    <Messages
                        message={message.message}
                        sender={message.sender}
                        key={message.id}
                    />
                )
            })}
        </div>
    )
}
