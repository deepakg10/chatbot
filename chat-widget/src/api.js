const API_BASE_URL = "http://127.0.0.1:8000";

export async function sendMessage(message, conversationId = null) {

    const response = await fetch(
        `${API_BASE_URL}/api/chat`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message,
                conversation_id: conversationId
            })
        }
    );

    if (!response.ok) {
        throw new Error(
            `API request failed: ${response.status}`
        );
    }

    return await response.json();
}
