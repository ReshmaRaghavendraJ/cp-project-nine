package com.example.Childlabour.Controller;

import com.example.Childlabour.Entity.Complaints;
import com.example.Childlabour.Entity.User;
import com.example.Childlabour.Repository.AreaRepository;
import com.example.Childlabour.Repository.ComplaintsRepository;
import com.example.Childlabour.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class ComplaintsController
{
    @Autowired
    ComplaintsRepository complaintsRepository;

    @Autowired
    AreaRepository areaRepository;

    @Autowired
    UserRepository userRepository;


    /* Post Complaints based on Area */
    @PostMapping("/addcomplaints/{areaid}/{userid}")
    public ResponseEntity<?> addcomplaints(@PathVariable Integer areaid,@PathVariable Integer userid,@RequestBody Complaints obj)
    {
        var areainfo=areaRepository.findById(areaid).orElseThrow(()->new RuntimeException("Areaid not found"));
        var userinfo=userRepository.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        obj.setArea3(areainfo);
        obj.setUser1(userinfo);
        obj.setStatus("Pending");
        complaintsRepository.save(obj);
        return new ResponseEntity<>("Complaints posted Successfully", HttpStatus.OK);
    }

    /* Display all Complaints */
    @GetMapping("/displayallcomplaints")
    public ResponseEntity<?> displayallcomplaints()
    {
        List<Complaints> complaintsList=complaintsRepository.findAll();
        return new ResponseEntity<>(complaintsList,HttpStatus.OK);
    }

    /* Display particular areas Complaints */
    @GetMapping("/getcomplaints/{areaid}")
    public ResponseEntity<?> getcomplaints(@PathVariable Integer areaid)
    {
        var areainfo=areaRepository.findById(areaid).orElseThrow(()->new RuntimeException("Areaid not found"));
        List<Complaints> complaintsList=complaintsRepository.findByArea3(areainfo);
        return new ResponseEntity<>(complaintsList,HttpStatus.OK);
    }

    /* Display Complaints based on User */
    @GetMapping("/getcomplaintsdetails/{userid}")
    public ResponseEntity<?> getcomplaintsdetails(@PathVariable Integer userid)
    {
        User userinfo=userRepository.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        List<Complaints> complaintsList=complaintsRepository.findByUser1(userinfo);
        return new ResponseEntity<>(complaintsList,HttpStatus.OK);
    }
}
