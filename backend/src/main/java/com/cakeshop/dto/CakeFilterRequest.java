package com.cakeshop.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class CakeFilterRequest {
    private String name;
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private Boolean featured;
    private String category;
    private String sortBy; // price_asc, price_desc, name_asc, name_desc
}
