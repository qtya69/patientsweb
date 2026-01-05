/*
* File: api.ts
* Author: Traxler Koppány
* Copyright: 2025, Traxler Koppány
* Group: Szoft II-N
* Date: 2026-01-05
* Github: https://github.com/qtya69/
* Licenc: MIT
*/
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Patient, Visit } from '../models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8000/api'; 

  constructor(private http: HttpClient) { }

  getPatients(): Observable<Patient[]> {
    return this.http.get<Patient[]>(`${this.apiUrl}/patients`);
  }

  createPatient(patient: Patient): Observable<Patient> {
    return this.http.post<Patient>(`${this.apiUrl}/patients`, patient);
  }

  updatePatient(patient: Patient): Observable<Patient> {
    return this.http.put<Patient>(`${this.apiUrl}/patients/${patient.id}`, patient);
  }

  deletePatient(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/patients/${id}`);
  }


  getVisits(): Observable<Visit[]> {
    return this.http.get<Visit[]>(`${this.apiUrl}/visits`);
  }

  createVisit(visit: Visit): Observable<Visit> {
    return this.http.post<Visit>(`${this.apiUrl}/visits`, visit);
  }

  updateVisit(visit: Visit): Observable<Visit> {
    return this.http.put<Visit>(`${this.apiUrl}/visits/${visit.id}`, visit);
  }

  deleteVisit(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/visits/${id}`);
  }
}