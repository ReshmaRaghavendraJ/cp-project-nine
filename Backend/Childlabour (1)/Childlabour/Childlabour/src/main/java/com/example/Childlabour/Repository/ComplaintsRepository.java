package com.example.Childlabour.Repository;

import com.example.Childlabour.Entity.Area;
import com.example.Childlabour.Entity.Complaints;
import com.example.Childlabour.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ComplaintsRepository extends JpaRepository<Complaints,Integer>
{
    List<Complaints> findByArea3(Area areainfo);

    List<Complaints> findByUser1(User userinfo);
}
