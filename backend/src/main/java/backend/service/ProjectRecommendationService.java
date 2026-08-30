package backend.service;

import backend.dto.ProjectRecommendationResponse;
import backend.dto.ProjectRecommendationResponse.Project;
import backend.entity.StudentProfile;
import backend.entity.User;
import backend.repository.StudentProfileRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ProjectRecommendationService {

    private final StudentProfileRepository studentProfileRepository;

    public ProjectRecommendationService(
            StudentProfileRepository studentProfileRepository) {
        this.studentProfileRepository = studentProfileRepository;
    }

    public ProjectRecommendationResponse getProjects(User user) {

        StudentProfile profile = studentProfileRepository
                .findByUser(user)
                .orElseThrow(() ->
                        new RuntimeException("Student profile not found"));

        String skills = normalize(profile.getSkills());
        String interests = normalize(profile.getInterests());
        String careerGoal = normalize(profile.getCareerGoal());

        List<Project> projects = new ArrayList<>();

        projects.add(createProject(
                "Spring Boot E-Commerce API",
                "Intermediate",
                List.of(
                        "Java",
                        "Spring Boot",
                        "PostgreSQL",
                        "Spring Security",
                        "JWT",
                        "REST APIs"
                ),
                skills,
                interests,
                careerGoal
        ));

        projects.add(createProject(
                "Job Portal Backend",
                "Intermediate",
                List.of(
                        "Java",
                        "Spring Boot",
                        "PostgreSQL",
                        "JPA",
                        "JWT Authentication",
                        "REST APIs"
                ),
                skills,
                interests,
                careerGoal
        ));

        projects.add(createProject(
                "Microservices Order Management System",
                "Advanced",
                List.of(
                        "Spring Boot",
                        "Microservices",
                        "Docker",
                        "Apache Kafka",
                        "Redis",
                        "PostgreSQL"
                ),
                skills,
                interests,
                careerGoal
        ));

        projects.add(createProject(
                "AI Career Mentor Backend",
                "Advanced",
                List.of(
                        "Java",
                        "Spring Boot",
                        "Python",
                        "REST APIs",
                        "PostgreSQL",
                        "AI/ML"
                ),
                skills,
                interests,
                careerGoal
        ));

        projects.sort(
                (a, b) ->
                        Integer.compare(
                                b.getMatchScore(),
                                a.getMatchScore()
                        )
        );

        String career = determineCareer(
                skills,
                interests,
                careerGoal
        );

        return new ProjectRecommendationResponse(
                career,
                projects
        );
    }

    private Project createProject(
            String title,
            String difficulty,
            List<String> projectSkills,
            String skills,
            String interests,
            String careerGoal) {

        Project project = new Project(
                title,
                difficulty,
                projectSkills
        );

        int score = calculateScore(
                project,
                skills,
                interests,
                careerGoal
        );

        score = Math.min(score, 100);

        project.setMatchScore(score);

        project.setMatchReason(
                generateMatchReason(
                        project,
                        skills,
                        interests,
                        careerGoal
                )
        );

        return project;
    }

    private int calculateScore(
            Project project,
            String skills,
            String interests,
            String careerGoal) {

        int careerScore = calculateCareerScore(
                project,
                careerGoal,
                interests
        );

        int skillScore = calculateSkillScore(
                project,
                skills
        );

        int interestScore = calculateInterestScore(
                project,
                interests
        );

        /*
         * Overall recommendation:
         *
         * Career relevance = 50%
         * Existing skills   = 30%
         * Interests         = 20%
         */

        return careerScore + skillScore + interestScore;
    }

    private int calculateCareerScore(
            Project project,
            String careerGoal,
            String interests) {

        int score = 0;

        String title = project.getTitle().toLowerCase();

        /*
         * Backend career/interest
         */
        if (careerGoal.contains("backend")
                || interests.contains("backend")) {

            if (title.contains("backend")) {
                score += 25;
            }

            if (containsSkill(project, "Spring Boot")) {
                score += 15;
            }

            if (containsSkill(project, "REST APIs")) {
                score += 10;
            }
        }

        /*
         * Software Engineer career goal
         */
        if (careerGoal.contains("software engineer")) {

            if (containsSkill(project, "Java")) {
                score += 10;
            }

            if (containsSkill(project, "Spring Boot")) {
                score += 10;
            }

            if (containsSkill(project, "REST APIs")) {
                score += 5;
            }
        }

        /*
         * AI / Machine Learning career goal
         */
        if (careerGoal.contains("ai")
                || careerGoal.contains("machine learning")) {

            if (containsSkill(project, "AI/ML")) {
                score += 25;
            }

            if (containsSkill(project, "Python")) {
                score += 15;
            }
        }

        return Math.min(score, 50);
    }

    private int calculateSkillScore(
            Project project,
            String skills) {

        int matchingSkills = 0;

        for (String skill : project.getSkills()) {

            if (skills.contains(skill.toLowerCase())) {
                matchingSkills++;
            }
        }

        /*
         * Maximum skill score = 30
         */

        if (project.getSkills().isEmpty()) {
            return 0;
        }

        double percentage =
                (double) matchingSkills
                        / project.getSkills().size();

        return (int) Math.round(
                percentage * 30
        );
    }

    private int calculateInterestScore(
            Project project,
            String interests) {

        int matchingInterests = 0;

        for (String skill : project.getSkills()) {

            if (interests.contains(skill.toLowerCase())) {
                matchingInterests++;
            }
        }

        /*
         * Maximum interest score = 20
         */

        if (project.getSkills().isEmpty()) {
            return 0;
        }

        double percentage =
                (double) matchingInterests
                        / project.getSkills().size();

        return (int) Math.round(
                percentage * 20
        );
    }

    private String generateMatchReason(
            Project project,
            String skills,
            String interests,
            String careerGoal) {

        List<String> matchingSkills = new ArrayList<>();

        for (String skill : project.getSkills()) {

            if (skills.contains(skill.toLowerCase())) {
                matchingSkills.add(skill);
            }
        }

        StringBuilder reason = new StringBuilder();

        /*
         * Backend match
         */
        if ((careerGoal.contains("backend")
                || interests.contains("backend"))
                && (
                project.getTitle()
                        .toLowerCase()
                        .contains("backend")
                        || containsSkill(project, "Spring Boot")
                        || containsSkill(project, "REST APIs")
        )) {

            reason.append(
                    "Strong match for your backend development goal. "
            );

        } else if (careerGoal.contains("software engineer")
                && containsSkill(project, "Java")) {

            reason.append(
                    "Strong match for your software engineering goal. "
            );

        } else {

            reason.append(
                    "This project supports your career development. "
            );
        }

        /*
         * Existing skills
         */
        if (!matchingSkills.isEmpty()) {

            reason.append(
                    "It matches your existing skills: "
            );

            reason.append(
                    String.join(", ", matchingSkills)
            );

            reason.append(".");
        }

        /*
         * AI interest
         */
        if (interests.contains("artificial intelligence")
                && containsSkill(project, "AI/ML")) {

            reason.append(
                    " It also aligns with your AI interest."
            );
        }

        return reason.toString();
    }

    private boolean containsSkill(
            Project project,
            String requiredSkill) {

        for (String skill : project.getSkills()) {

            if (skill.equalsIgnoreCase(requiredSkill)) {
                return true;
            }
        }

        return false;
    }

    private String determineCareer(
            String skills,
            String interests,
            String careerGoal) {

        /*
         * Backend gets priority because the user has
         * explicit backend interest/skills.
         */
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

        return value
                .toLowerCase()
                .trim();
    }
}