package com.example.Childlabour.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter

public class Chat
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer chatid;
    private String messages;
    private LocalDateTime msgtime;
    private String roll;

    public Chat()
    {
    }

    public Chat(Integer chatid, String messages, LocalDateTime msgtime, String roll, User user3, Police police3) {
        this.chatid = chatid;
        this.messages = messages;
        this.msgtime = msgtime;
        this.roll = roll;
        this.user3 = user3;
        this.police3 = police3;
    }

    public Integer getChatid() {
        return chatid;
    }

    public void setChatid(Integer chatid) {
        this.chatid = chatid;
    }

    public String getMessages() {
        return messages;
    }

    public void setMessages(String messages) {
        this.messages = messages;
    }

    public LocalDateTime getMsgtime() {
        return msgtime;
    }

    public void setMsgtime(LocalDateTime msgtime) {
        this.msgtime = msgtime;
    }

    public String getRoll() {
        return roll;
    }

    public void setRoll(String roll) {
        this.roll = roll;
    }

    public User getUser3() {
        return user3;
    }

    public void setUser3(User user3) {
        this.user3 = user3;
    }

    public Police getPolice3() {
        return police3;
    }

    public void setPolice3(Police police3) {
        this.police3 = police3;
    }

    @ManyToOne
    @JoinColumn(name="userid")
    private User user3;

    @ManyToOne
    @JoinColumn(name="policeid")
    private Police police3;
}
