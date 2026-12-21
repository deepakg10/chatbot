import { sendMessage } from "./api.js";
import "./widget.css";


let conversationId = null;


function createWidget() {

    const button = document.createElement("button");

    button.className = "ai-chat-button";

    button.innerHTML = "💬";


    const windowElement =
        document.createElement("div");

    windowElement.className =
        "ai-chat-window";


    windowElement.innerHTML = `
        <div class="ai-chat-header">
            AI Assistant
        </div>

        <div class="ai-chat-messages">
        </div>

        <div class="ai-chat-input">

            <input
                type="text"
                placeholder="Ask a question..."
            />

            <button>
                Send
            </button>

        </div>
    `;


    document.body.appendChild(button);

    document.body.appendChild(windowElement);


    const messages =
        windowElement.querySelector(
            ".ai-chat-messages"
        );

    const input =
        windowElement.querySelector(
            "input"
        );

    const sendButton =
        windowElement.querySelector(
            ".ai-chat-input button"
        );


    button.addEventListener(
        "click",
        () => {

            if (
                windowElement.style.display ===
                "flex"
            ) {

                windowElement.style.display =
                    "none";

            } else {

                windowElement.style.display =
                    "flex";
            }
        }
    );


    function addMessage(
        text,
        type
    ) {

        const message =
            document.createElement("div");

        message.className =
            `message ${type}`;

        message.textContent = text;

        messages.appendChild(message);

        messages.scrollTop =
            messages.scrollHeight;
    }


    async function send() {

        const message =
            input.value.trim();

        if (!message) {
            return;
        }


        addMessage(
            message,
            "user"
        );

        input.value = "";


        try {

            addMessage(
                "Thinking...",
                "assistant"
            );


            const result =
                await sendMessage(
                    message,
                    conversationId
                );


            conversationId =
                result.conversation_id;


            const assistantMessages =
                messages.querySelectorAll(
                    ".assistant"
                );


            const lastAssistant =
                assistantMessages[
                    assistantMessages.length - 1
                ];


            lastAssistant.textContent =
                result.answer;


        } catch (error) {

            addMessage(
                "Sorry, I could not connect to the AI service.",
                "error"
            );

            console.error(error);
        }
    }


    sendButton.addEventListener(
        "click",
        send
    );


    input.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                send();
            }
        }
    );
}


if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        createWidget
    );

} else {

    createWidget();
}
