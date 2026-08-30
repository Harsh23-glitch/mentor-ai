package backend.service;

import backend.dto.StudentProfileResponse;
import backend.dto.UpdateStudentProfileRequest;
import backend.entity.StudentProfile;
import backend.entity.User;
import backend.repository.StudentProfileRepository;
import org.springframework.stereotype.Service;

@Service
public class StudentProfileService {

    private final StudentProfileRepository studentProfileRepository;

    public StudentProfileService(
            StudentProfileRepository studentProfileRepository) {

        this.studentProfileRepository = studentProfileRepository;
    }

    public StudentProfileResponse getOrCreateProfile(User user) {

        StudentProfile profile = studentProfileRepository
                .findByUser(user)
                .orElseGet(() -> {

                    StudentProfile newProfile = new StudentProfile();
                    newProfile.setUser(user);

                    return studentProfileRepository.save(newProfile);
                });

        return toResponse(profile);
    }

    public StudentProfileResponse updateProfile(
            User user,
            UpdateStudentProfileRequest request) {

        StudentProfile profile = studentProfileRepository
                .findByUser(user)
                .orElseGet(() -> {

                    StudentProfile newProfile = new StudentProfile();
                    newProfile.setUser(user);

                    return newProfile;
                });

        profile.setCollege(request.getCollege());
        profile.setCourse(request.getCourse());
        profile.setYear(request.getYear());
        profile.setSkills(request.getSkills());
        profile.setInterests(request.getInterests());
        profile.setCareerGoal(request.getCareerGoal());

        StudentProfile savedProfile =
                studentProfileRepository.save(profile);

        return toResponse(savedProfile);
    }

    private StudentProfileResponse toResponse(
            StudentProfile profile) {

        User user = profile.getUser();

        StudentProfileResponse response =
                new StudentProfileResponse();

        response.setId(profile.getId());
        response.setUserId(user.getId());
        response.setEmail(user.getEmail());
        response.setFullName(user.getFullName());

        response.setCollege(profile.getCollege());
        response.setCourse(profile.getCourse());
        response.setYear(profile.getYear());
        response.setSkills(profile.getSkills());
        response.setInterests(profile.getInterests());
        response.setCareerGoal(profile.getCareerGoal());

        return response;
    }
}