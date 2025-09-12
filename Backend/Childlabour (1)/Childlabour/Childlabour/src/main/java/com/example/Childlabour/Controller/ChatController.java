package com.example.Childlabour.Controller;

import com.example.Childlabour.Entity.Chat;
import com.example.Childlabour.Repository.ChatRepository;
import com.example.Childlabour.Repository.ComplaintsRepository;
import com.example.Childlabour.Repository.PoliceRepository;
import com.example.Childlabour.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@CrossOrigin("*")

public class ChatController
{
    @Autowired
    ChatRepository chatRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    PoliceRepository policeRepository;

    /* Chat with user */
    @PostMapping("/chatwithuser/{userid}/{policeid}")
    public ResponseEntity<?> chatWithUser(@PathVariable Integer userid, @PathVariable Integer policeid, @RequestBody Chat obj) {
        var userinfo = userRepository.findById(userid)
                .orElseThrow(() -> new RuntimeException("Userid not found"));
        var policeinfo = policeRepository.findById(policeid)
                .orElseThrow(() -> new RuntimeException("Policeid not found"));

        obj.setUser3(userinfo);
        obj.setPolice3(policeinfo);
        obj.setMsgtime(LocalDateTime.now());
        obj.setRoll("police");  // explicitly mark sender

        chatRepository.save(obj);

        return new ResponseEntity<>("Message sent successfully", HttpStatus.OK);
    }


    // Get chat between user and police
    record ChatDTO(String message, String sender, LocalDateTime time) {}

    @GetMapping("/getchat/{userid}/{policeid}")
    public ResponseEntity<?> getChat(@PathVariable Integer userid, @PathVariable Integer policeid) {
        var user = userRepository.findById(userid).orElseThrow(() -> new RuntimeException("User not found"));
        var police = policeRepository.findById(policeid).orElseThrow(() -> new RuntimeException("Police not found"));

        var chatList = chatRepository.findByUser3AndPolice3OrderByMsgtimeAsc(user, police);

        var dtoList = chatList.stream()
                .map(chat -> new ChatDTO(
                        chat.getMessages(),
                        chat.getRoll(),   // "police" or "user"
                        chat.getMsgtime()
                ))
                .toList();

        return ResponseEntity.ok(dtoList);
    }

    /* Display all chats of particular user */
    @GetMapping("displaychat/{userid}")
    public ResponseEntity<?> displaychat(@PathVariable Integer userid)
    {
        var userinfo=userRepository.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        List<Chat> chathistory=chatRepository.findByUser3(userinfo);
        return new ResponseEntity<>(chathistory,HttpStatus.OK);
    }

    /* Chat with Police */
    @PostMapping("/chatwithpolice/{userid}/{policeid}")
    public ResponseEntity<?> chatwithpolice(@PathVariable Integer userid, @PathVariable Integer policeid, @RequestBody Chat obj) {
        var userinfo = userRepository.findById(userid)
                .orElseThrow(() -> new RuntimeException("Userid not found"));
        var policeinfo = policeRepository.findById(policeid)
                .orElseThrow(() -> new RuntimeException("Policeid not found"));

        obj.setUser3(userinfo);
        obj.setPolice3(policeinfo);
        obj.setMsgtime(LocalDateTime.now());
        obj.setRoll("user");  // explicitly mark sender

        chatRepository.save(obj);

        return new ResponseEntity<>("Message sent successfully", HttpStatus.OK);
    }

}
