package com.HMS.Hospital.controller;

import com.HMS.Hospital.service.PatientService;
import com.HMS.Hospital.entity.Patient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class PatientController {

    @Autowired
    private PatientService patientService;

    @GetMapping("/patients")
    public List<Patient> getAllPatients(){
        return patientService.getAllPatient();
    }

    @GetMapping("/patients/{id}")
    public Patient getPatientById(@PathVariable int id){
        return patientService.getPatientById(id);
    }

    @PostMapping("/patients")
    public Patient getPatientById(@RequestBody Patient patient){
        return patientService.addPatient(patient);
    }

    @PutMapping("/patients/{id}")
    public Patient updatePatient(@PathVariable int id,
                                 @RequestBody Patient patient) {
        return patientService.updatePatient(id, patient);
    }

    @DeleteMapping("/patients/{id}")
    public String deletePatient(@PathVariable int id) {
        patientService.deletePatient(id);
        return "Patient deleted successfully";
    }

}
