package com.hms.service;

import com.hms.model.Patient;
import com.hms.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class PatientService {

    @Autowired
    private PatientRepository patientRepository;

    public Patient save(Patient patient) {
        return patientRepository.save(patient);
    }

    public Page<Patient> findAll(int page, int size) {
        return patientRepository.findAll(PageRequest.of(page, size));
    }

    public Optional<Patient> findById(Long id) {
        return patientRepository.findById(id);
    }

    public boolean existsByRegistrationNumber(String regNum) {
        return patientRepository.existsByRegistrationNumber(regNum);
    }

    public Patient update(Long id, Patient updated) {
        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + id));
        patient.setPatientName(updated.getPatientName());
        patient.setAge(updated.getAge());
        patient.setBloodGroup(updated.getBloodGroup());
        patient.setGender(updated.getGender());
        patient.setWardNumber(updated.getWardNumber());
        patient.setDoctorName(updated.getDoctorName());
        patient.setPhone(updated.getPhone());
        patient.setEmail(updated.getEmail());
        return patientRepository.save(patient);
    }

    public void deleteById(Long id) {
        patientRepository.deleteById(id);
    }
}
