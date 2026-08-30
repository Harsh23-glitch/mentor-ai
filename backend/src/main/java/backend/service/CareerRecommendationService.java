package backend.service;

import backend.dto.CareerRecommendationResponse;
import backend.entity.StudentProfile;
import backend.entity.User;
import backend.repository.StudentProfileRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CareerRecommendationService {

    private final StudentProfileRepository studentProfileRepository;

    public CareerRecommendationService(
            StudentProfileRepository studentProfileRepository) {
        this.studentProfileRepository = studentProfileRepository;
    }

    public CareerRecommendationResponse getRecommendations(User user) {

        StudentProfile profile = studentProfileRepository
                .findByUser(user)
                .orElseThrow(() -> new IllegalStateException(
                        "Student profile not found"
                ));

        List<String> recommendations = new ArrayList<>();

        String skills = profile.getSkills() == null
                ? ""
                : profile.getSkills().toLowerCase();

        String interests = profile.getInterests() == null
                ? ""
                : profile.getInterests().toLowerCase();

        String careerGoal = profile.getCareerGoal() == null
                ? ""
                : profile.getCareerGoal().toLowerCase();

        if (skills.contains("java")
                || skills.contains("spring boot")
                || skills.contains("rest")) {

            recommendations.add("Backend Software Engineer");
            recommendations.add("Java Spring Boot Developer");
        }

        if (skills.contains("python")
                || interests.contains("artificial intelligence")
                || interests.contains("ai")) {

            recommendations.add("AI/ML Engineer");
            recommendations.add("Python Developer");
        }

        if (skills.contains("sql")) {
            recommendations.add("Backend Software Engineer");
        }

        if (interests.contains("software engineering")
                || careerGoal.contains("software engineer")) {

            recommendations.add("Software Engineer");
        }

        if (recommendations.isEmpty()) {
            recommendations.add("Software Engineer");
        }

        List<String> uniqueRecommendations =
                recommendations.stream()
                        .distinct()
                        .toList();

        String primaryRecommendation =
                uniqueRecommendations.get(0);

        return new CareerRecommendationResponse(
                primaryRecommendation,
                uniqueRecommendations
        );
    }
}