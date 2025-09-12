package com.example.Childlabour.Repository;

import com.example.Childlabour.Entity.City;
import com.example.Childlabour.Entity.State;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CityRepository extends JpaRepository<City,Integer>
{
    List<City> findByState1(State stateinfo);
}
