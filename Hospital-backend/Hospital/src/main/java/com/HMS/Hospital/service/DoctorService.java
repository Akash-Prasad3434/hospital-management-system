package com.HMS.Hospital.service;
import com.HMS.Hospital.exception.ResourceNotFoundException;

import com.HMS.Hospital.entity.Appointment;
import com.HMS.Hospital.entity.Doctor;
import com.HMS.Hospital.repository.AppointmentRepository;
import com.HMS.Hospital.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DoctorService {

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }


    public Doctor addDoctor(Doctor doctor) {
        return doctorRepository.save(doctor);
    }

    public Doctor getDoctorById(int id) {
        return doctorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Doctor not found with id " + id));
    }

    public Doctor updateDoctor(int id, Doctor updatedDoctor) {
        Doctor existing = doctorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Doctor not found with id " + id));

        existing.setName(updatedDoctor.getName());
        existing.setSpecialization(updatedDoctor.getSpecialization());
        return doctorRepository.save(existing);
    }

    public void deleteDoctor(int id) {
        List<Appointment> appointments =
                appointmentRepository.findByDoctorId(id);
        appointmentRepository.deleteAll(appointments);

        if (!doctorRepository.existsById(id)) {
            throw new ResourceNotFoundException(
                    "Doctor not found with id " + id);
        }
        doctorRepository.deleteById(id);
    }

}
