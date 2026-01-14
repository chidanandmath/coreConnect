import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  reason: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private appointments: Appointment[] = [];
  private appointmentsSubject = new BehaviorSubject<Appointment[]>([]);
  
  constructor() {
    this.loadAppointments();
  }

  private loadAppointments() {
    const stored = localStorage.getItem('appointments');
    if (stored) {
      this.appointments = JSON.parse(stored);
    } else {
      this.appointments = [
        {
          id: '1',
          patientId: 'patient',
          doctorId: 'doc1',
          doctorName: 'Dr. Sarah Johnson',
          date: '2026-01-15',
          time: '10:00',
          reason: 'Regular checkup',
          status: 'scheduled'
        }
      ];
      this.saveAppointments();
    }
    this.appointmentsSubject.next(this.appointments);
  }

  private saveAppointments() {
    localStorage.setItem('appointments', JSON.stringify(this.appointments));
    this.appointmentsSubject.next(this.appointments);
  }

  getAppointments(patientId: string): Observable<Appointment[]> {
    return this.appointmentsSubject.asObservable();
  }

  bookAppointment(appointment: Omit<Appointment, 'id'>): Appointment {
    const newAppointment: Appointment = {
      ...appointment,
      id: Date.now().toString()
    };
    this.appointments.push(newAppointment);
    this.saveAppointments();
    return newAppointment;
  }

  updateAppointment(id: string, updates: Partial<Appointment>) {
    const index = this.appointments.findIndex(a => a.id === id);
    if (index !== -1) {
      this.appointments[index] = { ...this.appointments[index], ...updates };
      this.saveAppointments();
    }
  }

  cancelAppointment(id: string) {
    this.updateAppointment(id, { status: 'cancelled' });
  }
}
