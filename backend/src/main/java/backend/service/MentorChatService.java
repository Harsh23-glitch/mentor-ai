package backend.service;

import backend.dto.ChatHistoryResponse;
import backend.dto.MentorChatResponse;
import backend.entity.ChatMessage;
import backend.entity.StudentProfile;
import backend.entity.User;
import backend.repository.ChatMessageRepository;
import backend.repository.StudentProfileRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;

@Service
public class MentorChatService {

    private final StudentProfileRepository studentProfileRepository;
    private final ChatMessageRepository chatMessageRepository;
    private final GeminiService geminiService;
    private final ObjectMapper objectMapper;

    public MentorChatService(
            StudentProfileRepository studentProfileRepository,
            ChatMessageRepository chatMessageRepository,
            GeminiService geminiService,
            ObjectMapper objectMapper) {

        this.studentProfileRepository = studentProfileRepository;
        this.chatMessageRepository = chatMessageRepository;
        this.geminiService = geminiService;
        this.objectMapper = objectMapper;
    }

    public MentorChatResponse chat(
            User user,
            String userMessage) {

        StudentProfile profile =
                studentProfileRepository
                        .findByUser(user)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Student profile not found"));

        String career = determineCareer(profile);

        String skills =
                profile.getSkills() == null
                        ? "No skills provided"
                        : profile.getSkills();

        String interests =
                profile.getInterests() == null
                        ? "No interests provided"
                        : profile.getInterests();

        String careerGoal =
                profile.getCareerGoal() == null
                        ? "No career goal provided"
                        : profile.getCareerGoal();

        // Save student's message
        ChatMessage userMessageEntity =
                new ChatMessage(
                        user,
                        userMessage,
                        "USER"
                );

        chatMessageRepository.save(userMessageEntity);

        // Get recent conversation
        List<ChatMessage> history =
                chatMessageRepository
                        .findTop20ByUserOrderByCreatedAtDesc(user);

        Collections.reverse(history);

        StringBuilder conversation =
                new StringBuilder();

        for (ChatMessage message : history) {

            conversation
                    .append(message.getSender())
                    .append(": ")
                    .append(message.getMessage())
                    .append("\n");
        }

        String prompt = """
                You are Mentor AI, a professional career mentor.

                Student Profile:

                Name:
                %s

                Career Goal:
                %s

                Career Classification:
                %s

                Current Skills:
                %s

                Interests:
                %s

                Conversation History:
                %s

                Latest Student Question:
                %s

                Use the student's profile and conversation history
                to give a personalized answer.

                Maintain context from previous messages.

                Return ONLY valid JSON.
                Do not use markdown.
                Do not use ```json.
                Do not add text before or after the JSON.

                Use exactly this structure:

                {
                  "message": "A personalized answer to the student's question",
                  "career": "The recommended career path",
                  "suggestedSkills": [
                    "skill 1",
                    "skill 2",
                    "skill 3"
                  ],
                  "nextSteps": [
                    "step 1",
                    "step 2",
                    "step 3"
                  ],
                  "why": "Explain why these recommendations are suitable for the student"
                }

                Rules:

                - suggestedSkills should contain 3 to 6 skills.
                - nextSteps should contain 3 to 5 practical actions.
                - Consider the student's existing skills.
                - Avoid recommending skills the student already clearly knows,
                  unless recommending an advanced level.
                - Prioritize skills useful for the career goal.
                - Keep recommendations practical.
                - Use previous conversation context when relevant.
                """.formatted(
                user.getFullName(),
                careerGoal,
                career,
                skills,
                interests,
                conversation,
                userMessage
        );

        // Generate Gemini response
        String aiResponse =
                geminiService.generateResponse(prompt);

        // Save AI response
        ChatMessage aiMessageEntity =
                new ChatMessage(
                        user,
                        aiResponse,
                        "AI"
                );

        chatMessageRepository.save(aiMessageEntity);

        // Convert Gemini JSON to response DTO
        try {

            return objectMapper.readValue(
                    aiResponse,
                    MentorChatResponse.class
            );

        } catch (Exception e) {

            System.out.println(
                    "Gemini returned invalid JSON:"
            );

            System.out.println(aiResponse);

            return new MentorChatResponse(
                    aiResponse,
                    career,
                    List.of(
                            "Microservices",
                            "Docker"
                    ),
                    List.of(
                            "Learn Microservices fundamentals",
                            "Build a Dockerized Spring Boot project",
                            "Practice system design"
                    ),
                    "These skills build on your existing backend foundation."
            );
        }
    }

    // Get conversation history
    public List<ChatHistoryResponse> getChatHistory(User user) {

        List<ChatMessage> messages =
                chatMessageRepository
                        .findTop20ByUserOrderByCreatedAtDesc(user);

        Collections.reverse(messages);

        return messages.stream()
                .map(message ->
                        new ChatHistoryResponse(
                                message.getId(),
                                message.getSender(),
                                message.getMessage(),
                                message.getCreatedAt()
                        )
                )
                .toList();
    }

    private String determineCareer(
            StudentProfile profile) {

        String skills =
                normalize(profile.getSkills());

        String interests =
                normalize(profile.getInterests());

        String careerGoal =
                normalize(profile.getCareerGoal());

        if (careerGoal.contains("backend")
                || interests.contains("backend")
                || skills.contains("spring boot")
                || skills.contains("rest api")) {

            return "Backend Software Engineer";
        }

        if (careerGoal.contains("ai")
                || careerGoal.contains("machine learning")
                || interests.contains("artificial intelligence")
                || skills.contains("python")) {

            return "AI/ML Engineer";
        }

        return "Software Engineer";
    }

    private String normalize(String value) {

        if (value == null) {
            return "";
        }

        return value.toLowerCase().trim();
    }
}