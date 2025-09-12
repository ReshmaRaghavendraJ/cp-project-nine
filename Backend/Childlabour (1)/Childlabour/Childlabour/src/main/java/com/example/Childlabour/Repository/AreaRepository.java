package com.example.Childlabour.Repository;

import com.example.Childlabour.Entity.Area;
import com.example.Childlabour.Entity.City;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AreaRepository extends JpaRepository<Area,Integer>
{
    List<Area> findByCity2(City cityinfo);
}
