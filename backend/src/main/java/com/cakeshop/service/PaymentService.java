package com.cakeshop.service;

import com.cakeshop.dto.PaymentIntentRequest;
import com.cakeshop.model.Cake;
import com.cakeshop.model.Order;
import com.cakeshop.model.OrderItem;
import com.cakeshop.model.User;
import com.cakeshop.repository.CakeRepository;
import com.cakeshop.repository.OrderRepository;
import com.cakeshop.repository.UserRepository;
import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.PaymentIntent;
import com.stripe.param.PaymentIntentCreateParams;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

@Service
public class PaymentService {
    
    @Value("${stripe.api.key}")
    private String stripeApiKey;
    
    @Autowired
    private CakeRepository cakeRepository;
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @PostConstruct
    public void init() {
        Stripe.apiKey = stripeApiKey;
    }
    
    @Transactional
    public Map<String, String> createPaymentIntent(PaymentIntentRequest request, String username) throws StripeException {
        BigDecimal totalAmount = BigDecimal.ZERO;
        
        for (PaymentIntentRequest.CartItem item : request.getItems()) {
            Cake cake = cakeRepository.findById(item.getCakeId())
                    .orElseThrow(() -> new RuntimeException("Cake not found: " + item.getCakeId()));
            
            BigDecimal itemTotal = cake.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
            totalAmount = totalAmount.add(itemTotal);
        }
        
        // Convert to cents for Stripe
        long amountInCents = totalAmount.multiply(BigDecimal.valueOf(100)).longValue();
        
        PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
                .setAmount(amountInCents)
                .setCurrency("usd")
                .setAutomaticPaymentMethods(
                        PaymentIntentCreateParams.AutomaticPaymentMethods.builder()
                                .setEnabled(true)
                                .build()
                )
                .build();
        
        PaymentIntent paymentIntent = PaymentIntent.create(params);
        
        // Create order
        User user = username != null ? userRepository.findByUsername(username).orElse(null) : null;
        
        Order order = new Order();
        order.setUser(user);
        order.setTotalAmount(totalAmount);
        order.setStatus("PENDING");
        order.setOrderDate(LocalDateTime.now());
        order.setStripePaymentIntentId(paymentIntent.getId());
        order.setCustomerEmail(request.getEmail());
        order.setShippingAddress(request.getShippingAddress());
        order.setCustomerPhone(request.getPhone());
        order.setItems(new ArrayList<>());
        
        for (PaymentIntentRequest.CartItem item : request.getItems()) {
            Cake cake = cakeRepository.findById(item.getCakeId()).orElseThrow();
            
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setCake(cake);
            orderItem.setQuantity(item.getQuantity());
            orderItem.setPrice(cake.getPrice());
            
            order.getItems().add(orderItem);
        }
        
        orderRepository.save(order);
        
        Map<String, String> response = new HashMap<>();
        response.put("clientSecret", paymentIntent.getClientSecret());
        response.put("orderId", order.getId().toString());
        
        return response;
    }
    
    @Transactional
    public void confirmPayment(String paymentIntentId) {
        Order order = orderRepository.findByStripePaymentIntentId(paymentIntentId)
                .orElseThrow(() -> new RuntimeException("Order not found for payment intent: " + paymentIntentId));
        
        order.setStatus("PAID");
        orderRepository.save(order);
    }
}
