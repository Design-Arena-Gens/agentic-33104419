package com.cakeshop.service;

import com.cakeshop.dto.CakeFilterRequest;
import com.cakeshop.model.Cake;
import com.cakeshop.repository.CakeRepository;
import com.cakeshop.specification.CakeSpecification;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CakeService {
    
    @Autowired
    private CakeRepository cakeRepository;
    
    public List<Cake> getAllCakes() {
        return cakeRepository.findAll();
    }
    
    public Optional<Cake> getCakeById(Long id) {
        return cakeRepository.findById(id);
    }
    
    public List<Cake> getFeaturedCakes() {
        return cakeRepository.findByFeaturedTrue();
    }
    
    public List<Cake> filterCakes(CakeFilterRequest filterRequest) {
        Specification<Cake> spec = CakeSpecification.filterCakes(
                filterRequest.getName(),
                filterRequest.getMinPrice(),
                filterRequest.getMaxPrice(),
                filterRequest.getFeatured(),
                filterRequest.getCategory()
        );
        
        Sort sort = Sort.unsorted();
        if (filterRequest.getSortBy() != null) {
            switch (filterRequest.getSortBy()) {
                case "price_asc":
                    sort = Sort.by(Sort.Direction.ASC, "price");
                    break;
                case "price_desc":
                    sort = Sort.by(Sort.Direction.DESC, "price");
                    break;
                case "name_asc":
                    sort = Sort.by(Sort.Direction.ASC, "name");
                    break;
                case "name_desc":
                    sort = Sort.by(Sort.Direction.DESC, "name");
                    break;
            }
        }
        
        return cakeRepository.findAll(spec, sort);
    }
    
    public Cake saveCake(Cake cake) {
        return cakeRepository.save(cake);
    }
    
    public void deleteCake(Long id) {
        cakeRepository.deleteById(id);
    }
}
