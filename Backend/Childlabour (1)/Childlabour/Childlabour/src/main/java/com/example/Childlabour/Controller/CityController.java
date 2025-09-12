package com.example.Childlabour.Controller;

import com.example.Childlabour.Entity.City;
import com.example.Childlabour.Repository.CityRepository;
import com.example.Childlabour.Repository.StateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class CityController
{
    @Autowired
    CityRepository cityRepository;

    @Autowired
    StateRepository stateRepository;

    /* Add City Details */
    @PostMapping("/addcity/{stateid}")
    public ResponseEntity<?> addcity(@PathVariable Integer stateid, @RequestBody City obj)
    {
        var stateinfo=stateRepository.findById(stateid).orElseThrow(()->new RuntimeException("Stateid not found"));
        obj.setState1(stateinfo);
        cityRepository.save(obj);
        return new ResponseEntity<>("City added Successfully", HttpStatus.OK);
    }

    /* Display all City Details */
    @GetMapping("/displayallcity")
    public ResponseEntity<?> displayallcity()
    {
        var citylist=cityRepository.findAll();
        return new ResponseEntity<>(citylist,HttpStatus.OK);
    }

    /* Display city based on State */
    @GetMapping("/getcity/{stateid}")
    public ResponseEntity<?> getcity(@PathVariable Integer stateid)
    {
        var stateinfo=stateRepository.findById(stateid).orElseThrow(()->new RuntimeException("Stateid not found"));
        List<City> cityinfo=cityRepository.findByState1(stateinfo);
        return new ResponseEntity<>(cityinfo,HttpStatus.OK);
    }
    
}
