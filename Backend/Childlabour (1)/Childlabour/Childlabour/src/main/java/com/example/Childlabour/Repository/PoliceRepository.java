package com.example.Childlabour.Repository;

import com.example.Childlabour.Entity.Police;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PoliceRepository extends JpaRepository<Police,Integer>
{
    Optional<Police> findByEmailid(String emailid);
}
