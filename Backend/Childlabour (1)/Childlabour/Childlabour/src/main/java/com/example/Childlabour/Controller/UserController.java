package com.example.Childlabour.Controller;

import com.example.Childlabour.Entity.User;
import com.example.Childlabour.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@CrossOrigin("*")

public class UserController
{
    @Autowired
    UserRepository userRepository;

    /* User Login Check */
    @GetMapping("/userlogincheck/{emailid}/{password}")
    public ResponseEntity<?> userlogincheck(@PathVariable String emailid,@PathVariable String password)
    {
        Optional<User> userOptional =userRepository.findByEmailid(emailid);
        if(!userOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid is incorrect", HttpStatus.UNAUTHORIZED);
        }
        var userinfo=userOptional.get();
        if(userinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(userinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.CONFLICT);
        }
    }

    /* User Registeration */
    @PostMapping("/userregister")
    public ResponseEntity<?> userregister(@RequestBody User obj)
    {
        userRepository.save(obj);
        return new ResponseEntity<>("User Registered Successfully",HttpStatus.OK);
    }
}
