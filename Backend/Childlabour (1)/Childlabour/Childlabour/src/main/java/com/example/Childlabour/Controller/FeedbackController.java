package com.example.Childlabour.Controller;

import com.example.Childlabour.Entity.Feedback;
import com.example.Childlabour.Repository.ComplaintsRepository;
import com.example.Childlabour.Repository.FeedbackRepository;
import com.example.Childlabour.Repository.RescueRepository;
import com.example.Childlabour.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class FeedbackController
{
    @Autowired
    FeedbackRepository feedbackRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    ComplaintsRepository complaintsRepository;

    /* Post Feedback */
    @PostMapping("/postfeedback/{userid}/{complaintid}")
    public ResponseEntity<?> postfeedback(@PathVariable Integer userid,@PathVariable Integer complaintid, @RequestBody Feedback obj)
    {
        var userinfo=userRepository.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        var complaintinfo=complaintsRepository.findById(complaintid).orElseThrow(()->new RuntimeException("Complaintid not found"));
        Optional<Feedback> existing=feedbackRepository.findByUser2AndComplaints4(userinfo,complaintinfo);
        if(existing.isPresent())
        {
            return new ResponseEntity<>("Feedback Already Posted",HttpStatus.CONFLICT);
        }
        obj.setUser2(userinfo);
        obj.setComplaints4(complaintinfo);
        feedbackRepository.save(obj);
        return new ResponseEntity<>("Feedback Posted Successfully", HttpStatus.OK);
    }

    /* Display All Feedback Details */
    @GetMapping("/displayallfeedback")
    public ResponseEntity<?> displayallfeedback()
    {
        List<Feedback> feedbackList=feedbackRepository.findAll();
        return new ResponseEntity<>(feedbackList,HttpStatus.OK);
    }
}
