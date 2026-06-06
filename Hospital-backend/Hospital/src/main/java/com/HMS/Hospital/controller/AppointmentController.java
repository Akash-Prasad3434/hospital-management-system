package com.HMS.Hospital.controller;

import com.HMS.Hospital.service.AppointmentService;
import com.HMS.Hospital.entity.Appointment;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/appointments")
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    @GetMapping
    public List<Appointment> getAll() {
        return appointmentService.getAllAppointments();
    }

    @GetMapping("/doctor/{doctorId}")
    public List<Appointment> getByDoctor(@PathVariable int doctorId) {
        return appointmentService.getByDoctor(doctorId);
    }

    @GetMapping("/patient/{patientId}")
    public List<Appointment> getByPatient(@PathVariable int patientId) {
        return appointmentService.getByPatient(patientId);
    }

    @PostMapping
    public Appointment book(@RequestBody Map<String, String> body) {

        return appointmentService.bookAppointment(
                Integer.parseInt(body.get("doctorId")),
                Integer.parseInt(body.get("patientId")),
                body.get("scheduledAt")
        );
    }

    @PutMapping("/{id}/status")
    public Appointment updateAppointment(@PathVariable int id, @RequestBody Map<String, String> body) {
        return appointmentService.updateAppointment(id, body.get("status"));
    }


}
