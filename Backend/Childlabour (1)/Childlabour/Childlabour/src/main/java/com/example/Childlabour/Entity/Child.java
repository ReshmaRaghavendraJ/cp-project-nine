package com.example.Childlabour.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter

public class Child
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer childid;


}
