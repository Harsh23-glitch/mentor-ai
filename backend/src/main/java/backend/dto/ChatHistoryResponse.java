package backend.dto;

import java.time.LocalDateTime;

public class ChatHistoryResponse {

    private Long id;
    private String sender;
    private String message;
    private LocalDateTime createdAt;

    public ChatHistoryResponse() {
    }

    public ChatHistoryResponse(
            Long id,
            String sender,
            String message,
            LocalDateTime createdAt) {

        this.id = id;
        this.sender = sender;
        this.message = message;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public String getSender() {
        return sender;
    }

    public String getMessage() {
        return message;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}