package backend.dto;

import java.util.List;

public class MentorChatResponse {

    private String message;
    private String career;
    private List<String> suggestedSkills;
    private List<String> nextSteps;
    private String why;

    public MentorChatResponse() {
    }

    public MentorChatResponse(
            String message,
            String career,
            List<String> suggestedSkills,
            List<String> nextSteps,
            String why) {

        this.message = message;
        this.career = career;
        this.suggestedSkills = suggestedSkills;
        this.nextSteps = nextSteps;
        this.why = why;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getCareer() {
        return career;
    }

    public void setCareer(String career) {
        this.career = career;
    }

    public List<String> getSuggestedSkills() {
        return suggestedSkills;
    }

    public void setSuggestedSkills(List<String> suggestedSkills) {
        this.suggestedSkills = suggestedSkills;
    }

    public List<String> getNextSteps() {
        return nextSteps;
    }

    public void setNextSteps(List<String> nextSteps) {
        this.nextSteps = nextSteps;
    }

    public String getWhy() {
        return why;
    }

    public void setWhy(String why) {
        this.why = why;
    }
}