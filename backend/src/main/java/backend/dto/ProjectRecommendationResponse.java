package backend.dto;

import java.util.List;

public class ProjectRecommendationResponse {

    private String career;
    private List<Project> projects;

    public ProjectRecommendationResponse(
            String career,
            List<Project> projects) {

        this.career = career;
        this.projects = projects;
    }

    public String getCareer() {
        return career;
    }

    public List<Project> getProjects() {
        return projects;
    }

    public static class Project {

        private String title;
        private String difficulty;
        private List<String> skills;
        private int matchScore;
        private String matchReason;

        public Project(
                String title,
                String difficulty,
                List<String> skills) {

            this.title = title;
            this.difficulty = difficulty;
            this.skills = skills;
        }

        public String getTitle() {
            return title;
        }

        public String getDifficulty() {
            return difficulty;
        }

        public List<String> getSkills() {
            return skills;
        }

        public int getMatchScore() {
            return matchScore;
        }

        public void setMatchScore(int matchScore) {
            this.matchScore = matchScore;
        }

        public String getMatchReason() {
            return matchReason;
        }

        public void setMatchReason(String matchReason) {
            this.matchReason = matchReason;
        }
    }
}