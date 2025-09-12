package com.example.Childlabour.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Complaints
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer complaintid;
    private String title;
    private String description;
    private String childname;
    private Integer age;
    private String gender;
    @Lob
    @Column(columnDefinition ="LONGTEXT")
    private String photo;
    private String status;


    public Complaints()
    {
    }

    public Complaints(Integer complaintid, String title, String description, String childname, Integer age, String gender, String photo, String status, Area area3, User user1, List<Rescue> rescue1, List<Feedback> feedback1) {
        this.complaintid = complaintid;
        this.title = title;
        this.description = description;
        this.childname = childname;
        this.age = age;
        this.gender = gender;
        this.photo = photo;
        this.status = status;
        this.area3 = area3;
        this.user1 = user1;
        this.rescue1 = rescue1;
        this.feedback1 = feedback1;
    }

    public Integer getComplaintid() {
        return complaintid;
    }

    public void setComplaintid(Integer complaintid) {
        this.complaintid = complaintid;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getChildname() {
        return childname;
    }

    public void setChildname(String childname) {
        this.childname = childname;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getPhoto() {
        return photo;
    }

    public void setPhoto(String photo) {
        this.photo = photo;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Area getArea3() {
        return area3;
    }

    public void setArea3(Area area3) {
        this.area3 = area3;
    }

    public User getUser1() {
        return user1;
    }

    public void setUser1(User user1) {
        this.user1 = user1;
    }

    public List<Rescue> getRescue1() {
        return rescue1;
    }

    public void setRescue1(List<Rescue> rescue1) {
        this.rescue1 = rescue1;
    }

    public List<Feedback> getFeedback1() {
        return feedback1;
    }

    public void setFeedback1(List<Feedback> feedback1) {
        this.feedback1 = feedback1;
    }

    @ManyToOne
    @JoinColumn(name="areaid")
    private Area area3;

    @ManyToOne
    @JoinColumn(name="userid")
    private User user1;

    @OneToMany(mappedBy = "complaints3")
    @JsonIgnore
    private List<Rescue> rescue1;

    @OneToMany(mappedBy = "complaints4")
    @JsonIgnore
    private List<Feedback> feedback1;
}
