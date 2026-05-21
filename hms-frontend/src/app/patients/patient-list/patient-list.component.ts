import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-patient-list',
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.css']
})
export class PatientListComponent implements OnInit {
  patients: any[] = [];
  currentPage = 0;
  pageSize = 5;
  totalPages = 0;
  totalElements = 0;
  successMsg = '';
  errorMsg = '';

  constructor(
    private patientService: PatientService,
    private authService: AuthService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients() {
    this.patientService.getAll(this.currentPage, this.pageSize).subscribe({
      next: (data) => {
        this.patients = data.content;
        this.totalPages = data.totalPages;
        this.totalElements = data.totalElements;
      },
      error: () => { this.errorMsg = 'Failed to load patients.'; }
    });
  }

  goToPage(page: number) {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.loadPatients();
    }
  }

  editPatient(id: number) {
    this.router.navigate(['/patients/edit', id]);
  }

  deletePatient(patient: any) {
    if (!confirm(`Are you sure you want to delete ${patient.patientName}?`)) return;
    this.patientService.delete(patient.id).subscribe({
      next: (res) => {
        this.successMsg = res.message;
        this.errorMsg = '';
        if (this.patients.length === 1 && this.currentPage > 0) {
          this.currentPage--;
        }
        this.loadPatients();
        setTimeout(() => this.successMsg = '', 3000);
      },
      error: (err) => { this.errorMsg = err.error?.message || 'Delete failed.'; }
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }
}
