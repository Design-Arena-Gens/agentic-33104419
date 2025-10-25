package com.cakeshop.repository;

import com.cakeshop.model.Cake;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CakeRepository extends JpaRepository<Cake, Long>, JpaSpecificationExecutor<Cake> {
    List<Cake> findByFeaturedTrue();
    List<Cake> findByCategory(String category);
}
