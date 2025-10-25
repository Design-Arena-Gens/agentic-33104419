package com.cakeshop.controller;

import com.cakeshop.dto.CakeFilterRequest;
import com.cakeshop.model.Cake;
import com.cakeshop.service.CakeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cakes")
public class CakeController {
    
    @Autowired
    private CakeService cakeService;
    
    @GetMapping
    public ResponseEntity<List<Cake>> getAllCakes() {
        return ResponseEntity.ok(cakeService.getAllCakes());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Cake> getCakeById(@PathVariable Long id) {
        return cakeService.getCakeById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/featured")
    public ResponseEntity<List<Cake>> getFeaturedCakes() {
        return ResponseEntity.ok(cakeService.getFeaturedCakes());
    }
    
    @PostMapping("/filter")
    public ResponseEntity<List<Cake>> filterCakes(@RequestBody CakeFilterRequest filterRequest) {
        return ResponseEntity.ok(cakeService.filterCakes(filterRequest));
    }
    
    @PostMapping
    public ResponseEntity<Cake> createCake(@RequestBody Cake cake) {
        return ResponseEntity.ok(cakeService.saveCake(cake));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Cake> updateCake(@PathVariable Long id, @RequestBody Cake cake) {
        cake.setId(id);
        return ResponseEntity.ok(cakeService.saveCake(cake));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCake(@PathVariable Long id) {
        cakeService.deleteCake(id);
        return ResponseEntity.ok().build();
    }
}
