package com.example.Childlabour.Repository;

import com.example.Childlabour.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User,Integer>
{
    Optional<User> findByEmailid(String emailid);
}
