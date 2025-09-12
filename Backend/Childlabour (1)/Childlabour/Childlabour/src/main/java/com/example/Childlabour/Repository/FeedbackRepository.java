package com.example.Childlabour.Repository;

import com.example.Childlabour.Entity.Complaints;
import com.example.Childlabour.Entity.Feedback;
import com.example.Childlabour.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FeedbackRepository extends JpaRepository<Feedback,Integer>
{
    Optional<Feedback> findByUser2AndComplaints4(User userinfo, Complaints complaintinfo);
}
