import type {
    ChatMessage
} from "../types/chat";


interface Props {
    messages: ChatMessage[];
}


export default function MessageList({
    messages
}: Props) {

    return (
        <div className="message-list">

            {messages.map(
                (message, index) => (

                    <div
                        key={index}
                        className={
                            `message ${message.role}`
                        }
                    >

                        <strong>
                            {
                                message.role ===
                                "user"
                                    ? "You"
                                    : "AI"
                            }
                        </strong>

                        <div>
                            {message.content}
                        </div>

                    </div>

                )
            )}

        </div>
    );
}
