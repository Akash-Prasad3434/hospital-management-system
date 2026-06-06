package com.HMS.Hospital.service;
import com.HMS.Hospital.exception.ResourceNotFoundException;

import com.HMS.Hospital.entity.Patient;
import com.HMS.Hospital.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PatientService {

    @Autowired
    private PatientRepository patientRepository;

    public List<Patient> getAllPatient(){
        return patientRepository.findAll();
    }


    public Patient addPatient(Patient patient){
        return patientRepository.save(patient);
    }

    public Patient getPatientById(int id) {
        return patientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Patient not found with id " + id));
    }

    public Patient updatePatient(int id, Patient updatedPatient) {
        Patient existing = patientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Patient not found with id " + id));

        existing.setName(updatedPatient.getName());
        existing.setBloodGroup(updatedPatient.getBloodGroup());
        existing.setAddress(updatedPatient.getAddress());
        return patientRepository.save(existing);
    }

    public void deletePatient(int id) {
        patientRepository.deleteById(id);
    }

}
