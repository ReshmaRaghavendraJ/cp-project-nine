package com.example.Childlabour.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;


@Entity
@Getter
@Setter
public class Feedback
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer feedbackid;
    private String feedback;

    public Feedback()
    {
    }

    public Feedback(Integer feedbackid, String feedback, User user2, Complaints complaints4) {
        this.feedbackid = feedbackid;
        this.feedback = feedback;
        this.user2 = user2;
        this.complaints4 = complaints4;
    }

    public Integer getFeedbackid() {
        return feedbackid;
    }

    public void setFeedbackid(Integer feedbackid) {
        this.feedbackid = feedbackid;
    }

    public String getFeedback() {
        return feedback;
    }

    public void setFeedback(String feedback) {
        this.feedback = feedback;
    }

    public User getUser2() {
        return user2;
    }

    public void setUser2(User user2) {
        this.user2 = user2;
    }

    public Complaints getComplaints4() {
        return complaints4;
    }

    public void setComplaints4(Complaints complaints4) {
        this.complaints4 = complaints4;
    }

    @ManyToOne()
    @JoinColumn(name="userid")
    private User user2;

    @ManyToOne
    @JoinColumn(name="complaintid")
    private Complaints complaints4;
}
