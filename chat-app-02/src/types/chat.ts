export interface ChatRequest {
    message: string;
    conversation_id?: string | null;
}


export interface ChatResponse {
    answer: string;
    conversation_id: string;
}


export interface ChatMessage {
    role: "user" | "assistant";
    content: string;
}
