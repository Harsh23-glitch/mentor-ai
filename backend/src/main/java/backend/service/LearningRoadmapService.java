package backend.service;

import backend.dto.LearningRoadmapResponse;
import backend.dto.LearningRoadmapResponse.RoadmapPhase;
import backend.entity.User;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LearningRoadmapService {

    public LearningRoadmapResponse generateRoadmap(User user) {

        List<RoadmapPhase> phases = List.of(

                new RoadmapPhase(
                        1,
                        "Advanced Java",
                        List.of(
                                "Collections Framework",
                                "Streams and Lambda Expressions",
                                "Exception Handling",
                                "Multithreading",
                                "JVM Fundamentals"
                        )
                ),

                new RoadmapPhase(
                        2,
                        "Spring Boot",
                        List.of(
                                "REST API Development",
                                "Spring Data JPA",
                                "Spring Security",
                                "JWT Authentication",
                                "Unit and Integration Testing"
                        )
                ),

                new RoadmapPhase(
                        3,
                        "Database and Backend Architecture",
                        List.of(
                                "PostgreSQL",
                                "Database Optimization",
                                "Transactions",
                                "Caching",
                                "API Design"
                        )
                ),

                new RoadmapPhase(
                        4,
                        "Microservices",
                        List.of(
                                "Microservice Architecture",
                                "Service-to-Service Communication",
                                "API Gateway",
                                "Service Discovery",
                                "Fault Tolerance"
                        )
                ),

                new RoadmapPhase(
                        5,
                        "Docker and DevOps",
                        List.of(
                                "Docker Fundamentals",
                                "Docker Compose",
                                "CI/CD Basics",
                                "Application Deployment",
                                "Environment Configuration"
                        )
                ),

                new RoadmapPhase(
                        6,
                        "Distributed Systems",
                        List.of(
                                "Redis",
                                "Apache Kafka",
                                "Message Queues",
                                "Event-Driven Architecture",
                                "Scalability"
                        )
                ),

                new RoadmapPhase(
                        7,
                        "Cloud and Capstone Project",
                        List.of(
                                "AWS Fundamentals",
                                "Cloud Deployment",
                                "Monitoring and Logging",
                                "Production Security",
                                "Build and Deploy a Complete Backend System"
                        )
                )
        );

        return new LearningRoadmapResponse(
                "Backend Software Engineer",
                "6-8 months",
                phases
        );
    }
}