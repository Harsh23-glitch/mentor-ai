package backend.dto;

import java.util.List;

public class CareerAnalysisResponse {

    private String career;
    private String matchReason;
    private List<String> currentSkills;
    private List<String> skillsToLearn;
    private String nextStep;

    public CareerAnalysisResponse(
            String career,
            String matchReason,
            List<String> currentSkills,
            List<String> skillsToLearn,
            String nextStep) {

        this.career = career;
        this.matchReason = matchReason;
        this.currentSkills = currentSkills;
        this.skillsToLearn = skillsToLearn;
        this.nextStep = nextStep;
    }

    public String getCareer() {
        return career;
    }

    public String getMatchReason() {
        return matchReason;
    }

    public List<String> getCurrentSkills() {
        return currentSkills;
    }

    public List<String> getSkillsToLearn() {
        return skillsToLearn;
    }

    public String getNextStep() {
        return nextStep;
    }
}