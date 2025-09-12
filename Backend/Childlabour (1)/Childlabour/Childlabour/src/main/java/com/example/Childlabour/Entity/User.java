package com.example.Childlabour.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class User
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer userid;
    private String username;
    private String emailid;
    private String password;

    public User()
    {
    }

    public User(Integer userid, String username, String emailid, String password, List<Complaints> complaints1, List<Feedback> feedback1, List<Chat> chat1) {
        this.userid = userid;
        this.username = username;
        this.emailid = emailid;
        this.password = password;
        this.complaints1 = complaints1;
        this.feedback1 = feedback1;
        this.chat1 = chat1;
    }

    public Integer getUserid() {
        return userid;
    }

    public void setUserid(Integer userid) {
        this.userid = userid;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public List<Complaints> getComplaints1() {
        return complaints1;
    }

    public void setComplaints1(List<Complaints> complaints1) {
        this.complaints1 = complaints1;
    }

    public List<Feedback> getFeedback1() {
        return feedback1;
    }

    public void setFeedback1(List<Feedback> feedback1) {
        this.feedback1 = feedback1;
    }

    public List<Chat> getChat1() {
        return chat1;
    }

    public void setChat1(List<Chat> chat1) {
        this.chat1 = chat1;
    }

    @OneToMany(mappedBy = "user1")
    @JsonIgnore
    private List<Complaints> complaints1;

    @OneToMany(mappedBy = "user2")
    @JsonIgnore
    private List<Feedback> feedback1;

    @OneToMany(mappedBy = "user3")
    @JsonIgnore
    private List<Chat> chat1;
}
