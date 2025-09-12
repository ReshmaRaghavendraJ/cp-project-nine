package com.example.Childlabour.Repository;

import com.example.Childlabour.Entity.Complaints;
import com.example.Childlabour.Entity.Rescue;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RescueRepository extends JpaRepository<Rescue,Integer>
{
    Optional<Rescue> findByComplaints3(Complaints complaintinfo);
}
