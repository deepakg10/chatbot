import {
    useState
} from "react";

import MessageList from "./components/MessageList";
import ChatInput from "./components/ChatInput";

import {
    sendChatMessage
} from "./api/chatApi";

import type {
    ChatMessage
} from "./types/chat";


function App() {

    const [
        messages,
        setMessages
    ] = useState<ChatMessage[]>([]);


    const [
        conversationId,
        setConversationId
    ] = useState<
        string | null
    >(null);


    const [
        loading,
        setLoading
    ] = useState(false);


    async function sendMessage(
        message: string
    ) {

        setMessages(
            previous => [
                ...previous,
                {
                    role: "user",
                    content: message
                }
            ]
        );


        setLoading(true);


        try {

            const result =
                await sendChatMessage({
                    message,
                    conversation_id:
                        conversationId
                });


            setConversationId(
                result.conversation_id
            );


            setMessages(
                previous => [
                    ...previous,
                    {
                        role: "assistant",
                        content:
                            result.answer
                    }
                ]
            );


        } catch (error) {

            setMessages(
                previous => [
                    ...previous,
                    {
                        role: "assistant",
                        content:
                            "Unable to contact AI server."
                    }
                ]
            );

            console.error(error);

        } finally {

            setLoading(false);
        }
    }


    return (

        <div className="app">

            <aside className="sidebar">

                <h2>
                    AI Assistant
                </h2>

                <button>
                    + New Chat
                </button>

            </aside>


            <main className="chat-area">

                <header>
                    Company AI Assistant
                </header>


                <MessageList
                    messages={messages}
                />


                {loading && (

                    <div>
                        AI is thinking...
                    </div>

                )}


                <ChatInput
                    onSend={sendMessage}
                    disabled={loading}
                />

            </main>

        </div>
    );
}


export default App;