import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../../services/patient.service';

function noDoubleSpaceValidator(control: AbstractControl) {
  if (control.value && /  /.test(control.value)) {
    return { doubleSpace: true };
  }
  return null;
}

@Component({
  selector: 'app-patient-form',
  templateUrl: './patient-form.component.html',
  styleUrls: ['./patient-form.component.css']
})
export class PatientFormComponent implements OnInit {
  patientForm: FormGroup;
  isEditMode = false;
  patientId: number | null = null;
  successMsg = '';
  errorMsg = '';
  loading = false;

  bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  genders = ['Male', 'Female', 'Other'];

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.patientForm = this.fb.group({
      registrationNumber: ['', [Validators.required]],
      patientName: ['', [Validators.required, noDoubleSpaceValidator]],
      age: ['', [Validators.required, Validators.min(0), Validators.max(150)]],
      bloodGroup: ['', Validators.required],
      gender: ['', Validators.required],
      wardNumber: ['', Validators.required],
      doctorName: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.patientId = +id;
      this.patientService.getById(this.patientId).subscribe({
        next: (p) => {
          this.patientForm.patchValue(p);
          this.patientForm.get('registrationNumber')!.disable();
        },
        error: () => { this.errorMsg = 'Patient not found.'; }
      });
    }
  }

  get f() { return this.patientForm.controls; }

  onSubmit() {
    if (this.patientForm.invalid) {
      this.patientForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.errorMsg = '';
    this.successMsg = '';
    const data = this.patientForm.getRawValue();

    if (this.isEditMode && this.patientId) {
      this.patientService.update(this.patientId, data).subscribe({
        next: (res) => {
          this.successMsg = res.message;
          this.loading = false;
          setTimeout(() => this.router.navigate(['/patients']), 1500);
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Update failed.';
          this.loading = false;
        }
      });
    } else {
      this.patientService.create(data).subscribe({
        next: (res) => {
          this.successMsg = res.message;
          this.loading = false;
          setTimeout(() => this.router.navigate(['/patients']), 1500);
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Failed to add patient.';
          this.loading = false;
        }
      });
    }
  }

  cancel() {
    this.router.navigate(['/patients']);
  }
}
