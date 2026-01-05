import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // <--- FONTOS
import { FormsModule } from '@angular/forms';     // <--- FONTOS
import { ApiService } from '../services/api'; // Ellenőrizd az útvonalat!
import { Patient } from '../models'; // Ellenőrizd az útvonalat!

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [CommonModule, FormsModule], // <--- ITT KELL IMPORTÁLNI ŐKET
  templateUrl: './patient.component.html',
  styleUrls: ['./patient.component.css']
})
export class PatientComponent implements OnInit {
  patients: Patient[] = [];
  currentPatient: Patient = { name: '', address: '', email: '' };
  isEditing: boolean = false;

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients() {
    this.api.getPatients().subscribe(data => this.patients = data);
  }

  savePatient() {
    if (this.isEditing) {
      this.api.updatePatient(this.currentPatient).subscribe(() => {
        this.loadPatients();
        this.resetForm();
      });
    } else {
      this.api.createPatient(this.currentPatient).subscribe(() => {
        this.loadPatients();
        this.resetForm();
      });
    }
  }

  editPatient(patient: Patient) {
    this.currentPatient = { ...patient };
    this.isEditing = true;
  }

  deletePatient(id: number | undefined) {
    if (id) {
      if(confirm("Biztosan törölni szeretné?")) {
        this.api.deletePatient(id).subscribe(() => this.loadPatients());
      }
    }
  }

  resetForm() {
    this.currentPatient = { name: '', address: '', email: '' };
    this.isEditing = false;
  }
}