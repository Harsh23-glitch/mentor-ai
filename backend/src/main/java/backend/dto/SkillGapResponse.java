package backend.dto;

import java.util.List;

public class SkillGapResponse {

    private String career;

    private List<String> currentSkills;

    private List<String> skillsToLearn;

    private List<String> prioritySkills;

    private String message;

    public SkillGapResponse() {
    }

    public SkillGapResponse(
            String career,
            List<String> currentSkills,
            List<String> skillsToLearn,
            List<String> prioritySkills,
            String message) {

        this.career = career;
        this.currentSkills = currentSkills;
        this.skillsToLearn = skillsToLearn;
        this.prioritySkills = prioritySkills;
        this.message = message;
    }

    public String getCareer() {
        return career;
    }

    public void setCareer(String career) {
        this.career = career;
    }

    public List<String> getCurrentSkills() {
        return currentSkills;
    }

    public void setCurrentSkills(List<String> currentSkills) {
        this.currentSkills = currentSkills;
    }

    public List<String> getSkillsToLearn() {
        return skillsToLearn;
    }

    public void setSkillsToLearn(List<String> skillsToLearn) {
        this.skillsToLearn = skillsToLearn;
    }

    public List<String> getPrioritySkills() {
        return prioritySkills;
    }

    public void setPrioritySkills(List<String> prioritySkills) {
        this.prioritySkills = prioritySkills;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}