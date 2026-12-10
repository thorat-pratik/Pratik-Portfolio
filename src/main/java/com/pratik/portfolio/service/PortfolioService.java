package com.pratik.portfolio.service;

import com.pratik.portfolio.model.Portfolio;
import com.pratik.portfolio.model.Experience;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PortfolioService {

    private final Portfolio portfolio = createPortfolio();

    public List<Portfolio> getAll() {
        return List.of(portfolio);
    }

    public Portfolio save(Portfolio portfolio) {
        return portfolio;
    }

    private Portfolio createPortfolio() {
        Portfolio profile = new Portfolio();
        profile.setId("pratik");
        profile.setName("Pratik Thorat");
        profile.setTechnicalSkills(List.of(
                "Java", "JavaScript", "Python", "Spring Boot", "Spring MVC", "Hibernate",
                "Spring Data JPA", "Microservices", "REST APIs", "Apache Kafka", "PostgreSQL",
                "MySQL", "MongoDB", "Microsoft Azure", "AWS", "Docker", "Jenkins", "GitLab",
                "Git", "Azure Repos", "Azure Pipelines", "JUnit", "Mockito", "Swagger", "FastAPI",
                "LLMs", "Ollama", "Qdrant", "Prompt Engineering", "React.js", "Node.js"
        ));
        profile.setExperience(List.of(
                experience("Bajaj Finserv", "Senior Software Engineer", "August 2026 - Present",
                        "Pune, Maharashtra, India", "On-site", true, List.of(), List.of()),
                experience("NCS Group", "Software Engineer", "April 2023 - July 2026",
                        "Pune District, Maharashtra, India", "", false,
                        List.of(
                                "Developed RESTful microservices using Java and Spring Boot.",
                                "Followed scalable, maintainable, and fault-tolerant architecture practices.",
                                "Worked with API Gateway architecture.",
                                "Contributed to Payment and Ledger module development.",
                                "Worked with PostgreSQL.",
                                "Implemented RestTemplate-based service integration.",
                                "Worked with Apache Kafka for asynchronous communication.",
                                "Supported Microsoft Azure application deployment and releases."
                        ),
                        List.of("Java", "Spring Boot", "Spring MVC", "Hibernate", "Spring Data JPA",
                                "Microservices", "REST APIs", "RestTemplate", "Apache Kafka", "PostgreSQL",
                                "Microsoft Azure", "Jenkins", "Git", "Azure Pipelines")),
                experience("NewAge Products Inc.", "Junior Software Engineer", "January 2023 - March 2023",
                        "", "", false, List.of(), List.of("Jenkins", "React.js")),
                experience("The Sparks Foundation", "Web Developer Intern", "June 2021 - July 2021",
                        "", "", false, List.of(), List.of())
        ));

        com.pratik.portfolio.model.Education education = new com.pratik.portfolio.model.Education();
        education.setInstitute("Sandip Institute of Technology and Research Center");
        education.setDegree("Bachelor of Engineering in Information Technology");
        education.setDuration("June 2018 - August 2022");
        education.setCgpa("8.23");
        education.setLocation("Pune, Maharashtra, India");
        profile.setEducation(education);

        com.pratik.portfolio.model.Project blog = new com.pratik.portfolio.model.Project();
        blog.setTitle("Blog Application");
        blog.setTechStack("Spring Boot / MySQL / React");
        blog.setHighlights(List.of(
                "Built REST APIs for managing users and posts.",
                "Added secure authentication, registration, and profile management.",
                "Improved data retrieval with optimized relational queries."
        ));

        com.pratik.portfolio.model.Project shop = new com.pratik.portfolio.model.Project();
        shop.setTitle("E-commerce Platform");
        shop.setTechStack("Spring Boot / Kafka / Microservices / React");
        shop.setHighlights(List.of(
                "Designed a microservices platform for transactions across services.",
                "Connected services with asynchronous Kafka events.",
                "Applied the API Gateway pattern for a secure, consistent entry point."
        ));
        profile.setProjects(List.of(blog, shop));
        profile.setCertifications(List.of(
                "Azure Fundamentals (AZ-900)",
                "Azure Developer Associate (AZ-204)",
                "Full Stack Web Development with React"
        ));
        return profile;
    }

    private Experience experience(String company, String designation, String dates, String location,
                                  String workMode, boolean current, List<String> responsibilities,
                                  List<String> technologies) {
        Experience experience = new Experience();
        experience.setCompany(company);
        experience.setDesignation(designation);
        experience.setDates(dates);
        experience.setLocation(location);
        experience.setWorkMode(workMode);
        experience.setCurrent(current);
        experience.setResponsibilities(responsibilities);
        experience.setTechnologies(technologies);
        return experience;
    }
}
