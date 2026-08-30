package backend.service;

import backend.dto.SkillGapResponse;
import backend.entity.StudentProfile;
import backend.entity.User;
import backend.repository.StudentProfileRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class SkillGapService {

    private final StudentProfileRepository studentProfileRepository;

    public SkillGapService(
            StudentProfileRepository studentProfileRepository) {

        this.studentProfileRepository =
                studentProfileRepository;
    }

    public SkillGapResponse analyzeSkillGap(User user) {

        StudentProfile profile =
                studentProfileRepository
                        .findByUser(user)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Student profile not found"));

        List<String> currentSkills =
                parseSkills(profile.getSkills());

        String career =
                determineCareer(profile);

        List<String> requiredSkills =
                getRequiredSkills(career);

        List<String> skillsToLearn =
                findMissingSkills(
                        currentSkills,
                        requiredSkills);

        List<String> prioritySkills =
                getPrioritySkills(
                        skillsToLearn);

        String message =
                generateMessage(
                        currentSkills,
                        skillsToLearn);

        return new SkillGapResponse(
                career,
                currentSkills,
                skillsToLearn,
                prioritySkills,
                message
        );
    }

    private List<String> parseSkills(String skills) {

        if (skills == null || skills.isBlank()) {
            return new ArrayList<>();
        }

        return Arrays.stream(
                        skills.split(","))
                .map(String::trim)
                .filter(skill -> !skill.isBlank())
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

    private List<String> getRequiredSkills(
            String career) {

        if (career.equals(
                "Backend Software Engineer")) {

            return List.of(
                    "Java",
                    "Spring Boot",
                    "SQL",
                    "REST APIs",
                    "Data Structures",
                    "Microservices",
                    "Docker",
                    "Redis",
                    "Apache Kafka",
                    "AWS"
            );
        }

        if (career.equals(
                "AI/ML Engineer")) {

            return List.of(
                    "Python",
                    "Machine Learning",
                    "Statistics",
                    "NumPy",
                    "Pandas",
                    "Scikit-learn",
                    "TensorFlow",
                    "SQL",
                    "Docker",
                    "AWS"
            );
        }

        return List.of(
                "Java",
                "Python",
                "Data Structures",
                "Algorithms",
                "SQL",
                "REST APIs",
                "Git",
                "Docker",
                "AWS"
        );
    }

    private List<String> findMissingSkills(
            List<String> currentSkills,
            List<String> requiredSkills) {

        List<String> missing =
                new ArrayList<>();

        for (String required :
                requiredSkills) {

            boolean found = false;

            for (String current :
                    currentSkills) {

                if (current.equalsIgnoreCase(
                        required)) {

                    found = true;
                    break;
                }
            }

            if (!found) {
                missing.add(required);
            }
        }

        return missing;
    }

    private List<String> getPrioritySkills(
            List<String> skillsToLearn) {

        List<String> priority =
                new ArrayList<>();

        List<String> priorityOrder =
                List.of(
                        "Microservices",
                        "Docker",
                        "Redis",
                        "Apache Kafka",
                        "AWS"
                );

        for (String skill :
                priorityOrder) {

            if (skillsToLearn.contains(skill)) {
                priority.add(skill);
            }
        }

        return priority;
    }

    private String generateMessage(
            List<String> currentSkills,
            List<String> skillsToLearn) {

        if (skillsToLearn.isEmpty()) {

            return "You already have the required skills for this career path.";
        }

        if (currentSkills.size() >= 5) {

            return "You have a strong foundation. Focus next on the missing advanced backend and cloud technologies.";
        }

        return "Build your core technical foundation before moving to advanced technologies.";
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