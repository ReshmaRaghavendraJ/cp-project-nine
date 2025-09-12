package com.example.Childlabour.Repository;

import com.example.Childlabour.Entity.Chat;
import com.example.Childlabour.Entity.Police;
import com.example.Childlabour.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChatRepository extends JpaRepository<Chat,Integer>
{
    List<Chat> findByUser3AndPolice3OrderByMsgtimeAsc(User user3, Police police3);

    List<Chat> findByUser3(User userinfo);
}
