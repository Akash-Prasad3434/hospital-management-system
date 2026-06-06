package com.HMS.Hospital.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;

    private String specialization;

    public Doctor(){

    }

    public Doctor(String name, String specialization){
        this.name = name;
        this.specialization = specialization;
    }

    public void setName(String name) { this.name = name; }
    public void setSpecialization(String specialization) {
        this.specialization = specialization;
    }

    public int getId(){
        return id;
    }

    public String getName(){
        return name;
    }

    public String getSpecialization(){
        return specialization;
    }



}
