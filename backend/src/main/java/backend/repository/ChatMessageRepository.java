package backend.repository;

import backend.entity.ChatMessage;
import backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChatMessageRepository
        extends JpaRepository<ChatMessage, Long> {

    List<ChatMessage> findTop20ByUserOrderByCreatedAtDesc(User user);
}