package backend.config;

import backend.entity.Role;
import backend.entity.RoleName;
import backend.repository.RoleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initializeRoles(RoleRepository roleRepository) {
        return args -> {

            if (roleRepository.findByName(RoleName.STUDENT).isEmpty()) {
                Role student = new Role();
                student.setName(RoleName.STUDENT);
                student.setDescription("Student user");
                roleRepository.save(student);
            }

            if (roleRepository.findByName(RoleName.MENTOR).isEmpty()) {
                Role mentor = new Role();
                mentor.setName(RoleName.MENTOR);
                mentor.setDescription("Mentor user");
                roleRepository.save(mentor);
            }

            if (roleRepository.findByName(RoleName.ADMIN).isEmpty()) {
                Role admin = new Role();
                admin.setName(RoleName.ADMIN);
                admin.setDescription("Administrator");
                roleRepository.save(admin);
            }
        };
    }
}