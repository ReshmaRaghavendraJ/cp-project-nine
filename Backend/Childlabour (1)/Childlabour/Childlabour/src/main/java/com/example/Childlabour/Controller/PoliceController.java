package com.example.Childlabour.Controller;

import com.example.Childlabour.Entity.Admin;
import com.example.Childlabour.Entity.Area;
import com.example.Childlabour.Entity.Police;
import com.example.Childlabour.Repository.AreaRepository;
import com.example.Childlabour.Repository.PoliceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@CrossOrigin("*")

public class PoliceController
{
    @Autowired
    PoliceRepository policeRepository;

    @Autowired
    AreaRepository areaRepository;

    /* Police Login Check */

    @GetMapping("/policelogincheck/{emailid}/{password}")
    public ResponseEntity<?> policelogincheck(@PathVariable String emailid, @PathVariable String password)
    {
        Optional<Police> policeOptional=policeRepository.findByEmailid(emailid);
        if(!policeOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid is incorrect", HttpStatus.UNAUTHORIZED);
        }
        var policeinfo=policeOptional.get();
        if(policeinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(policeinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.CONFLICT);
        }
    }

    /* Add Police Details */
    @PostMapping("/addpolicedetails/{areaid}")
    public ResponseEntity<?> addpolicedetails(@PathVariable Integer areaid,@RequestBody Police obj)
    {
        var areainfo=areaRepository.findById(areaid).orElseThrow(()->new RuntimeException("Areaid not found"));
        obj.setArea2(areainfo);
        policeRepository.save(obj);
        return new ResponseEntity<>("Police Details Added Successfully",HttpStatus.OK);
    }

    /* Display All Police Details */
    @GetMapping("/displayallpolice")
    public ResponseEntity<?> displayallpolice()
    {
        var policeList=policeRepository.findAll();
        return new ResponseEntity<>(policeList,HttpStatus.OK);
    }

    /* Get Particular Police Details */
    @GetMapping("/getpolice/{policeid}")
    public ResponseEntity<?> getpolice(@PathVariable Integer policeid)
    {
        var policeinfo=policeRepository.findById(policeid).orElseThrow(()->new RuntimeException("Policeid not found"));
        return new ResponseEntity<>(policeinfo,HttpStatus.OK);
    }
}
