package com.example.Childlabour.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Police
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer policeid;
    private String policename;
    private String emailid;
    private String password;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String photo;

    public Police()
    {
    }

    public Police(Integer policeid, String policename, String emailid, String password, String photo, Area area2, List<Rescue> rescue2, List<Chat> chat2) {
        this.policeid = policeid;
        this.policename = policename;
        this.emailid = emailid;
        this.password = password;
        this.photo = photo;
        this.area2 = area2;
        this.rescue2 = rescue2;
        this.chat2 = chat2;
    }

    public Integer getPoliceid() {
        return policeid;
    }

    public void setPoliceid(Integer policeid) {
        this.policeid = policeid;
    }

    public String getPolicename() {
        return policename;
    }

    public void setPolicename(String policename) {
        this.policename = policename;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPhoto() {
        return photo;
    }

    public void setPhoto(String photo) {
        this.photo = photo;
    }

    public Area getArea2() {
        return area2;
    }

    public void setArea2(Area area2) {
        this.area2 = area2;
    }

    public List<Rescue> getRescue2() {
        return rescue2;
    }

    public void setRescue2(List<Rescue> rescue2) {
        this.rescue2 = rescue2;
    }

    public List<Chat> getChat2() {
        return chat2;
    }

    public void setChat2(List<Chat> chat2) {
        this.chat2 = chat2;
    }

    @ManyToOne
    @JoinColumn(name="areaid")
    private Area area2;

    @OneToMany(mappedBy = "police2")
    @JsonIgnore
    private List<Rescue> rescue2;

    @OneToMany(mappedBy = "police3")
    @JsonIgnore
    private List<Chat> chat2;
}
