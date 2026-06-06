package com.HMS.Hospital.service;
import com.HMS.Hospital.exception.ResourceNotFoundException;

import com.HMS.Hospital.entity.Appointment;
import com.HMS.Hospital.entity.Doctor;
import com.HMS.Hospital.entity.Patient;
import com.HMS.Hospital.repository.AppointmentRepository;
import com.HMS.Hospital.repository.DoctorRepository;
import com.HMS.Hospital.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private PatientRepository patientRepository;

    public List<Appointment> getAllAppointments(){
        return appointmentRepository.findAll();
    }

    public List<Appointment> getByDoctor(int doctorId){
        return appointmentRepository.findByDoctorId(doctorId);
    }

    public List<Appointment> getByPatient(int patientId){
        return appointmentRepository.findByPatientId(patientId);
    }

    public Appointment bookAppointment(int doctorId,
                                       int patientId,
                                       String scheduledAt) {
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Doctor not found with id " + doctorId));

        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Patient not found with id " + patientId));

        Appointment appointment = new Appointment(
                doctor, patient,
                java.time.LocalDateTime.parse(scheduledAt),
                "PENDING"
        );
        return appointmentRepository.save(appointment);
    }

    public Appointment updateAppointment(int id, String status) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Appointment not found with id " + id));

        appointment.setStatus(status);
        return appointmentRepository.save(appointment);
    }

}
