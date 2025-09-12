package com.example.Childlabour.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter

public class Rescue
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer rescueid;
    private String status;
    private String Investigationsummary;

    public Rescue()
    {
    }

    public Rescue(Integer rescueid, String status, String investigationsummary, Complaints complaints3, Police police2) {
        this.rescueid = rescueid;
        this.status = status;
        Investigationsummary = investigationsummary;
        this.complaints3 = complaints3;
        this.police2 = police2;
    }

    public Integer getRescueid() {
        return rescueid;
    }

    public void setRescueid(Integer rescueid) {
        this.rescueid = rescueid;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getInvestigationsummary() {
        return Investigationsummary;
    }

    public void setInvestigationsummary(String investigationsummary) {
        Investigationsummary = investigationsummary;
    }

    public Complaints getComplaints3() {
        return complaints3;
    }

    public void setComplaints3(Complaints complaints3) {
        this.complaints3 = complaints3;
    }

    public Police getPolice2() {
        return police2;
    }

    public void setPolice2(Police police2) {
        this.police2 = police2;
    }

    @ManyToOne
    @JoinColumn(name="complaintid")
    private Complaints complaints3;

    @ManyToOne
    @JoinColumn(name="policeid")
    private Police police2;
}
