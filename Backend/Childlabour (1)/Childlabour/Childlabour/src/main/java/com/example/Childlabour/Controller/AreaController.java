package com.example.Childlabour.Controller;

import com.example.Childlabour.Entity.Area;
import com.example.Childlabour.Repository.AreaRepository;
import com.example.Childlabour.Repository.CityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class AreaController
{
    @Autowired
    AreaRepository areaRepository;

    @Autowired
    CityRepository cityRepository;

    /* Add Area Details */
    @PostMapping("/addarea/{cityid}")
    public ResponseEntity<?> addarea(@PathVariable Integer cityid, @RequestBody Area obj)
    {
        var cityinfo=cityRepository.findById(cityid).orElseThrow(()->new RuntimeException("Cityid not found"));
        obj.setCity2(cityinfo);
        areaRepository.save(obj);
        return new ResponseEntity<>("Area added Successfully", HttpStatus.OK);
    }

    /* Display All Area Details */
    @GetMapping("/displayallarea")
    public ResponseEntity<?> displayallarea()
    {
        var areaList=areaRepository.findAll();
        return new ResponseEntity<>(areaList,HttpStatus.OK);
    }

    /* Display Area based on City */
    @GetMapping("/getarea/{cityid}")
    public ResponseEntity<?> getarea(@PathVariable Integer cityid)
    {
        var cityinfo=cityRepository.findById(cityid).orElseThrow(()->new RuntimeException("Cityid not found"));
        List<Area> areainfo =areaRepository.findByCity2(cityinfo);
        return new ResponseEntity<>(areainfo,HttpStatus.OK);
    }

}
