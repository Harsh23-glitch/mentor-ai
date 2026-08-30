package backend.service;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import org.springframework.stereotype.Service;

@Service
public class GeminiService {

    private final Client geminiClient;

    public GeminiService(Client geminiClient) {
        this.geminiClient = geminiClient;
    }

    public String generateResponse(String prompt) {

        GenerateContentResponse response =
                geminiClient.models.generateContent(
                        "gemini-3-flash-preview",
                        prompt,
                        null
                );

        if (response == null || response.text() == null) {
            return "Sorry, I could not generate a response right now.";
        }

        return response.text();
    }
}