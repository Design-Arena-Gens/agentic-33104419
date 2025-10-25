package com.cakeshop.config;

import com.cakeshop.model.Cake;
import com.cakeshop.repository.CakeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private CakeRepository cakeRepository;
    
    @Override
    public void run(String... args) throws Exception {
        // Add sample cakes
        cakeRepository.save(createCake("Chocolate Delight", "Rich chocolate cake with dark chocolate ganache", 
            new BigDecimal("45.99"), "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400", 
            "Chocolate", true, 20, "Chocolate", "Medium"));
            
        cakeRepository.save(createCake("Vanilla Dream", "Classic vanilla cake with buttercream frosting", 
            new BigDecimal("39.99"), "https://images.unsplash.com/photo-1588195538326-c5b1e5b10b76?w=400", 
            "Vanilla", true, 15, "Vanilla", "Large"));
            
        cakeRepository.save(createCake("Red Velvet Romance", "Luxurious red velvet with cream cheese frosting", 
            new BigDecimal("49.99"), "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=400", 
            "Red Velvet", true, 18, "Red Velvet", "Medium"));
            
        cakeRepository.save(createCake("Strawberry Bliss", "Fresh strawberry cake with whipped cream", 
            new BigDecimal("42.99"), "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400", 
            "Fruit", false, 12, "Strawberry", "Small"));
            
        cakeRepository.save(createCake("Lemon Zest", "Refreshing lemon cake with citrus glaze", 
            new BigDecimal("37.99"), "https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=400", 
            "Fruit", false, 25, "Lemon", "Medium"));
            
        cakeRepository.save(createCake("Tiramisu Tower", "Italian tiramisu cake with mascarpone", 
            new BigDecimal("54.99"), "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400", 
            "Specialty", true, 10, "Coffee", "Large"));
            
        cakeRepository.save(createCake("Black Forest", "Classic German chocolate cherry cake", 
            new BigDecimal("47.99"), "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400", 
            "Chocolate", false, 14, "Chocolate Cherry", "Large"));
            
        cakeRepository.save(createCake("Carrot Cake", "Moist carrot cake with cream cheese frosting", 
            new BigDecimal("41.99"), "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400", 
            "Specialty", false, 22, "Carrot Spice", "Medium"));
            
        cakeRepository.save(createCake("Blueberry Cheesecake", "Creamy cheesecake with blueberry compote", 
            new BigDecimal("52.99"), "https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=400", 
            "Cheesecake", true, 16, "Blueberry", "Large"));
            
        cakeRepository.save(createCake("Caramel Macchiato", "Coffee-infused cake with caramel drizzle", 
            new BigDecimal("44.99"), "https://images.unsplash.com/photo-1557925923-33b27c4d5d7e?w=400", 
            "Specialty", false, 19, "Coffee", "Medium"));
            
        cakeRepository.save(createCake("Funfetti Birthday", "Colorful sprinkle cake for celebrations", 
            new BigDecimal("35.99"), "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400", 
            "Birthday", true, 30, "Vanilla Sprinkle", "Large"));
            
        cakeRepository.save(createCake("Triple Chocolate", "Three layers of chocolate perfection", 
            new BigDecimal("56.99"), "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400", 
            "Chocolate", true, 11, "Dark Chocolate", "Extra Large"));
    }
    
    private Cake createCake(String name, String description, BigDecimal price, String imageUrl, 
                           String category, Boolean featured, Integer stock, String flavor, String size) {
        Cake cake = new Cake();
        cake.setName(name);
        cake.setDescription(description);
        cake.setPrice(price);
        cake.setImageUrl(imageUrl);
        cake.setCategory(category);
        cake.setFeatured(featured);
        cake.setStockQuantity(stock);
        cake.setFlavor(flavor);
        cake.setSize(size);
        return cake;
    }
}
