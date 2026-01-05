/*
* File: patient.component.ts
* Author: Traxler Koppány
* Copyright: 2025, Traxler Koppány
* Group: Szoft II-N
* Date: 2026-01-05
* Github: https://github.com/qtya69/
* Licenc: MIT
*/
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api';
import { Patient } from '../models';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [CommonModule, FormsModule],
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