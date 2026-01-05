/*
* File: visit.component.ts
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
import { Visit } from '../models';

@Component({
  selector: 'app-visit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './visit.component.html',
  styleUrls: ['./visit.component.css']
})
export class VisitComponent implements OnInit {
  visits: Visit[] = [];
  currentVisit: Visit = { date: '', description: '', patientId: 0 };
  isEditing: boolean = false;

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.loadVisits();
  }

  loadVisits() {
    this.api.getVisits().subscribe(data => this.visits = data);
  }

  saveVisit() {
    if (this.isEditing) {
      this.api.updateVisit(this.currentVisit).subscribe(() => {
        this.loadVisits();
        this.resetForm();
      });
    } else {
      this.api.createVisit(this.currentVisit).subscribe(() => {
        this.loadVisits();
        this.resetForm();
      });
    }
  }

  editVisit(visit: Visit) {
    this.currentVisit = { ...visit };
    this.isEditing = true;
  }

  deleteVisit(id: number | undefined) {
    if (id) {
      if(confirm("Biztosan törölni szeretné?")) {
        this.api.deleteVisit(id).subscribe(() => this.loadVisits());
      }
    }
  }

  resetForm() {
    this.currentVisit = { date: '', description: '', patientId: 0 };
    this.isEditing = false;
  }
}