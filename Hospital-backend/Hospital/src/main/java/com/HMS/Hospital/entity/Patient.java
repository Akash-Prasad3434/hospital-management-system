package com.HMS.Hospital.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private String bloodGroup;
    private String address;

    public Patient(){}

    public Patient(String name, String bloodGroup, String address){
        this.name = name;
        this.bloodGroup = bloodGroup;
        this.address = address;
    }

    public int getId(){
        return id;
    }

    public String getName(){
        return name;
    }

    public String getBloodGroup(){
        return bloodGroup;
    }

    public String getAddress(){
        return address;
    }

    public void setName(String name) { this.name = name; }

    public void setBloodGroup(String bloodGroup) {
        this.bloodGroup = bloodGroup;
    }
    public void setAddress(String address) { this.address = address; }



}
