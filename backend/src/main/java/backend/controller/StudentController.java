package backend.controller;

import backend.dto.CareerAnalysisResponse;
import backend.dto.CareerRecommendationResponse;
import backend.dto.ChatHistoryResponse;
import backend.dto.LearningRoadmapResponse;
import backend.dto.MentorChatRequest;
import backend.dto.MentorChatResponse;
import backend.dto.ProjectRecommendationResponse;
import backend.dto.SkillGapResponse;
import backend.dto.StudentProfileResponse;
import backend.dto.UpdateStudentProfileRequest;
import backend.entity.User;
import backend.service.CareerAnalysisService;
import backend.service.CareerRecommendationService;
import backend.service.LearningRoadmapService;
import backend.service.MentorChatService;
import backend.service.ProjectRecommendationService;
import backend.service.SkillGapService;
import backend.service.StudentProfileService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student")
public class StudentController {

    private final StudentProfileService studentProfileService;
    private final CareerRecommendationService careerRecommendationService;
    private final CareerAnalysisService careerAnalysisService;
    private final LearningRoadmapService learningRoadmapService;
    private final ProjectRecommendationService projectRecommendationService;
    private final SkillGapService skillGapService;
    private final MentorChatService mentorChatService;

    public StudentController(
            StudentProfileService studentProfileService,
            CareerRecommendationService careerRecommendationService,
            CareerAnalysisService careerAnalysisService,
            LearningRoadmapService learningRoadmapService,
            ProjectRecommendationService projectRecommendationService,
            SkillGapService skillGapService,
            MentorChatService mentorChatService) {

        this.studentProfileService = studentProfileService;
        this.careerRecommendationService = careerRecommendationService;
        this.careerAnalysisService = careerAnalysisService;
        this.learningRoadmapService = learningRoadmapService;
        this.projectRecommendationService = projectRecommendationService;
        this.skillGapService = skillGapService;
        this.mentorChatService = mentorChatService;
    }

    @GetMapping("/profile")
    public StudentProfileResponse getProfile(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return studentProfileService.getOrCreateProfile(user);
    }

    @PutMapping("/profile")
    public StudentProfileResponse updateProfile(
            Authentication authentication,
            @RequestBody UpdateStudentProfileRequest request) {

        User user = (User) authentication.getPrincipal();

        return studentProfileService.updateProfile(user, request);
    }

    @GetMapping("/career-recommendations")
    public CareerRecommendationResponse getCareerRecommendations(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return careerRecommendationService.getRecommendations(user);
    }

    @GetMapping("/career-analysis")
    public CareerAnalysisResponse getCareerAnalysis(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return careerAnalysisService.analyze(user);
    }

    @GetMapping("/learning-roadmap")
    public LearningRoadmapResponse getLearningRoadmap(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return learningRoadmapService.generateRoadmap(user);
    }

    @GetMapping("/projects")
    public ProjectRecommendationResponse getProjects(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return projectRecommendationService.getProjects(user);
    }

    @GetMapping("/skill-gap")
    public SkillGapResponse getSkillGap(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return skillGapService.analyzeSkillGap(user);
    }

    @PostMapping("/chat")
    public MentorChatResponse chat(
            Authentication authentication,
            @RequestBody MentorChatRequest request) {

        User user = (User) authentication.getPrincipal();

        return mentorChatService.chat(
                user,
                request.getMessage()
        );
    }

    @GetMapping("/chat/history")
    public List<ChatHistoryResponse> getChatHistory(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return mentorChatService.getChatHistory(user);
    }
}