package backend.service;

import backend.dto.CareerAnalysisResponse;
import backend.entity.StudentProfile;
import backend.entity.User;
import backend.repository.StudentProfileRepository;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class CareerAnalysisService {

    private final StudentProfileRepository studentProfileRepository;

    public CareerAnalysisService(
            StudentProfileRepository studentProfileRepository) {
        this.studentProfileRepository = studentProfileRepository;
    }

    public CareerAnalysisResponse analyze(User user) {

        StudentProfile profile = studentProfileRepository
                .findByUser(user)
                .orElseThrow(() ->
                        new IllegalStateException("Student profile not found"));

        String career = "Backend Software Engineer";

        String matchReason =
                "Your Java, Spring Boot, SQL and REST API skills strongly "
                        + "match backend software engineering roles.";

        List<String> currentSkills = Arrays.asList(
                "Java",
                "Python",
                "Spring Boot",
                "SQL",
                "Data Structures",
                "REST APIs"
        );

        List<String> skillsToLearn = Arrays.asList(
                "Microservices",
                "Docker",
                "Redis",
                "Apache Kafka",
                "AWS"
        );

        String nextStep =
                "Build a production-grade Spring Boot microservices project "
                        + "using Docker, Redis and Kafka.";

        return new CareerAnalysisResponse(
                career,
                matchReason,
                currentSkills,
                skillsToLearn,
                nextStep
        );
    }
}