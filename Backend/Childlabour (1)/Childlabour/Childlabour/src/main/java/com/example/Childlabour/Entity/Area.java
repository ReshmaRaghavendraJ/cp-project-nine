package com.example.Childlabour.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Area
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer areaid;
    private String areaname;

    public Area()
    {
    }

    public Area(Integer areaid, String areaname, City city2, List<Police> police1, List<Complaints> complaints2) {
        this.areaid = areaid;
        this.areaname = areaname;
        this.city2 = city2;
        this.police1 = police1;
        this.complaints2 = complaints2;
    }

    public Integer getAreaid() {
        return areaid;
    }

    public void setAreaid(Integer areaid) {
        this.areaid = areaid;
    }

    public String getAreaname() {
        return areaname;
    }

    public void setAreaname(String areaname) {
        this.areaname = areaname;
    }

    public City getCity2() {
        return city2;
    }

    public void setCity2(City city2) {
        this.city2 = city2;
    }

    public List<Police> getPolice1() {
        return police1;
    }

    public void setPolice1(List<Police> police1) {
        this.police1 = police1;
    }

    public List<Complaints> getComplaints2() {
        return complaints2;
    }

    public void setComplaints2(List<Complaints> complaints2) {
        this.complaints2 = complaints2;
    }

    @ManyToOne
    @JoinColumn(name="cityid")
    private City city2;

    @OneToMany(mappedBy = "area2")
    @JsonIgnore
    private List<Police> police1;

    @OneToMany(mappedBy = "area3")
    @JsonIgnore
    private List<Complaints> complaints2;
}
