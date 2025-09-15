package com.example.employee.entity;

import java.time.LocalDate;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class AdvanceType {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;    

    @Column(nullable = false, unique = true)
    private String code;  

    private String name;               
    private String shortName;  

    @Column(nullable = false)
    private String recoveryHead;       
    private String description;        
    private LocalDate activeDate;     
    private Authorization authorization;

    // Getters and Setters
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public String getCode() {
        return code;
    }
    public void setCode(String code) {
        this.code = code;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getShortName() {
        return shortName;
    }
    public void setShortName(String shortName) {
        this.shortName = shortName;
    }
    public String getRecoveryHead() {
        return recoveryHead;
    }  
    public void setRecoveryHead(String recoveryHead) {
        this.recoveryHead = recoveryHead;
    }
    public String getDescription() {
        return description;
    }  
    public void setDescription(String description) {
        this.description = description;
    }
    public LocalDate getActiveDate() {
        return activeDate;
    }  
    public void setActiveDate(LocalDate activeDate) {
        this.activeDate = activeDate;
    }
    public Authorization getAuthorization() {
        return authorization;
    }  
    public void setAuthorization(Authorization authorization) {
        this.authorization = authorization;
    }
}
