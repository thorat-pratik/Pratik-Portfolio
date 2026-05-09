package com.pratik.portfolio.config;

import com.pratik.portfolio.model.Education;
import com.pratik.portfolio.model.Portfolio;
import com.pratik.portfolio.model.Project;
import com.pratik.portfolio.repository.PortfolioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner initPortfolio(PortfolioRepository repository) {
        return args -> {
            if (repository.count() > 0) {
                return;
            }

            Portfolio portfolio = new Portfolio();
            portfolio.setName("Pratik");
            portfolio.setTechnicalSkills(List.of(
                    "Languages: Java 8/17, JavaScript, C++, Python",
                    "Frameworks/Libraries: Spring Boot, Spring Cloud, Hibernate, React.js, JUnit, Mockito, Express.js",
                    "Tools: Apache Kafka, Microservices, Docker, Jenkins, GitLab, Git, Postman, AWS, Microsoft Azure, IntelliJ IDEA, GitHub Copilot",
                    "Databases: MySQL, MongoDB, PostgreSQL",
                    "Core Concepts: Data Structures and Algorithms, OOP with Java, Operating Systems, DBMS"
            ));

            Education education = new Education();
            education.setInstitute("Sandip Institute Of Technology and Research Center");
            education.setDegree("Bachelor of Engineering in Information Technology");
            education.setDuration("June 2018 - August 2022");
            education.setCgpa("8.23");
            education.setLocation("Nashik, India");
            portfolio.setEducation(education);

            Project blog = new Project();
            blog.setTitle("Blog Application");
            blog.setTechStack("Spring Boot, MySQL, React.js");
            blog.setHighlights(List.of(
                    "Designed and developed RESTful APIs for user and post management.",
                    "Added authentication and authorization for secure login, registration, and profile management.",
                    "Optimized relational database queries to improve data retrieval and application responsiveness."
            ));

            Project ecommerce = new Project();
            ecommerce.setTitle("E-commerce Platform");
            ecommerce.setTechStack("Kafka, Microservices, Spring Boot, React.js");
            ecommerce.setHighlights(List.of(
                    "Developed a microservices-based system handling sequential transactions across services.",
                    "Implemented Kafka event publishing for asynchronous service communication.",
                    "Used API Gateway pattern for backend abstraction and security."
            ));

            portfolio.setProjects(List.of(blog, ecommerce));
            portfolio.setCertifications(List.of(
                    "Microsoft Azure Fundamentals (AZ-900)",
                    "Azure Developer Associate (AZ-204)",
                    "Full Stack Web Development with React"
            ));

            repository.save(portfolio);
        };
    }
}
