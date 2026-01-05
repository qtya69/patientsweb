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
