package com.cakeshop.dto;

import lombok.Data;

import java.util.List;

@Data
public class PaymentIntentRequest {
    private List<CartItem> items;
    private String email;
    private String shippingAddress;
    private String phone;
    
    @Data
    public static class CartItem {
        private Long cakeId;
        private Integer quantity;
    }
}
