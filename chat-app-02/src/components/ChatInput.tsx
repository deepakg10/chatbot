import {
    useState
} from "react";


interface Props {
    onSend: (
        message: string
    ) => void;

    disabled?: boolean;
}


export default function ChatInput({
    onSend,
    disabled
}: Props) {

    const [
        message,
        setMessage
    ] = useState("");


    function send() {

        const value =
            message.trim();

        if (!value) {
            return;
        }

        onSend(value);

        setMessage("");
    }


    return (

        <div className="chat-input">

            <input
                value={message}
                onChange={
                    event =>
                        setMessage(
                            event.target.value
                        )
                }
                onKeyDown={
                    event => {

                        if (
                            event.key ===
                            "Enter"
                        ) {

                            send();
                        }
                    }
                }
                placeholder="Ask something..."
                disabled={disabled}
            />

            <button
                onClick={send}
                disabled={disabled}
            >
                Send
            </button>

        </div>
    );
}
