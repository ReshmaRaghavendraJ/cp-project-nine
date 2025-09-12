package com.example.Childlabour.Controller;

import com.example.Childlabour.Entity.State;
import com.example.Childlabour.Repository.StateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class StateController
{
    @Autowired
    StateRepository stateRepository;

    /* Add State Details */
    @PostMapping("/addstate")
    public ResponseEntity<?> addstate(@RequestBody State obj)
    {
        stateRepository.save(obj);
        return new ResponseEntity<>("State added Successfully", HttpStatus.OK);
    }

    /* Display All State Details */
    @GetMapping("/displayallstate")
    public ResponseEntity<?> displayallstate()
    {
        List<State> stateList=stateRepository.findAll();
        return new ResponseEntity<>(stateList,HttpStatus.OK);
    }

}
