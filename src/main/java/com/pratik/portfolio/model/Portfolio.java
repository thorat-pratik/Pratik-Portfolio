package com.pratik.portfolio.model;

import java.util.List;

public class Portfolio {

    private String id;
    private String name;
    private List<String> technicalSkills;
    private List<Experience> experience;
    private List<Project> projects;
    private Education education;
    private List<String> certifications;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public List<String> getTechnicalSkills() { return technicalSkills; }
    public void setTechnicalSkills(List<String> technicalSkills) { this.technicalSkills = technicalSkills; }
    public List<Experience> getExperience() { return experience; }
    public void setExperience(List<Experience> experience) { this.experience = experience; }
    public List<Project> getProjects() { return projects; }
    public void setProjects(List<Project> projects) { this.projects = projects; }
    public Education getEducation() { return education; }
    public void setEducation(Education education) { this.education = education; }
    public List<String> getCertifications() { return certifications; }
    public void setCertifications(List<String> certifications) { this.certifications = certifications; }
}
