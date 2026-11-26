package in.ac.bms.datajpa.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import in.ac.bms.datajpa.entity.Movie;

public interface MovieRepository
        extends JpaRepository<Movie, Integer>{

}
