package com.example.Childlabour.Controller;

import com.example.Childlabour.Entity.Rescue;
import com.example.Childlabour.Repository.ComplaintsRepository;
import com.example.Childlabour.Repository.PoliceRepository;
import com.example.Childlabour.Repository.RescueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@CrossOrigin("*")

public class RescueController
{
    @Autowired
    RescueRepository rescueRepository;

    @Autowired
    ComplaintsRepository complaintsRepository;

    @Autowired
    PoliceRepository policeRepository;

    /* Post Rescue Summary Details */
    @PostMapping("/postsummary/{complaintid}/{policeid}")
    public ResponseEntity<?> postsummary(@PathVariable Integer complaintid, @PathVariable Integer policeid, @RequestBody Rescue obj)
    {
        var complaintinfo=complaintsRepository.findById(complaintid).orElseThrow(()->new RuntimeException("Complaintid not found"));
        var policeinfo=policeRepository.findById(policeid).orElseThrow(()->new RuntimeException("Policeid not found"));
        Optional<Rescue>existing=rescueRepository.findByComplaints3(complaintinfo);
        if(existing.isPresent())
        {
            return new ResponseEntity<>("Summary Already Posted",HttpStatus.CONFLICT);
        }
        obj.setComplaints3(complaintinfo);
        obj.setPolice2(policeinfo);
        obj.setStatus("Rescued");
        complaintinfo.setStatus("Rescued");
        complaintsRepository.save(complaintinfo);
        rescueRepository.save(obj);
        return new ResponseEntity<>("Summary Posted Successfully", HttpStatus.OK);
    }
}
