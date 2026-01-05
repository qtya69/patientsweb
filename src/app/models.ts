/*
* File: models.ts
* Author: Traxler Koppány
* Copyright: 2025, Traxler Koppány
* Group: Szoft II-N
* Date: 2026-01-05
* Github: https://github.com/qtya69/
* Licenc: MIT
*/
export interface Patient {
  id?: number;
  name: string;
  address: string;
  email: string;
}

export interface Visit {
  id?: number;
  date: string;
  description: string;
  patientId: number;
}
