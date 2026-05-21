package com.hms.controller;

import com.hms.model.Patient;
import com.hms.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "http://localhost:4200")
public class PatientController {

    @Autowired
    private PatientService patientService;

    @GetMapping
    public ResponseEntity<Page<Patient>> getAllPatients(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        return ResponseEntity.ok(patientService.findAll(page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getPatientById(@PathVariable Long id) {
        return patientService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createPatient(@RequestBody Patient patient) {
        Map<String, Object> response = new HashMap<>();
        if (patientService.existsByRegistrationNumber(patient.getRegistrationNumber())) {
            response.put("message", "Registration number already exists in the system.");
            return ResponseEntity.badRequest().body(response);
        }
        Patient saved = patientService.save(patient);
        response.put("message", "Patient added successfully!");
        response.put("patient", saved);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updatePatient(@PathVariable Long id, @RequestBody Patient patient) {
        Map<String, Object> response = new HashMap<>();
        try {
            Patient updated = patientService.update(id, patient);
            response.put("message", "Patient updated successfully!");
            response.put("patient", updated);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deletePatient(@PathVariable Long id) {
        Map<String, String> response = new HashMap<>();
        if (patientService.findById(id).isEmpty()) {
            response.put("message", "Patient not found.");
            return ResponseEntity.badRequest().body(response);
        }
        patientService.deleteById(id);
        response.put("message", "Patient deleted successfully!");
        return ResponseEntity.ok(response);
    }
}
