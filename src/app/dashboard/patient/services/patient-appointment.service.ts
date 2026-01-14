import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AppointmentService, Appointment } from './appointment.service';
import { AuthService } from '../../../core/services/auth.service';

@Injectable({ providedIn: 'root' })
export class PatientAppointmentService {
  constructor(private appointmentService: AppointmentService, private auth: AuthService) {}

  getAppointments(): Observable<Appointment[]> {
    const user = this.auth.getUser();
    const patientId = user?.username;
    return this.appointmentService.getAppointments(patientId);
  }

  bookAppointment(appointment: Omit<Appointment, 'id'>) {
    const user = this.auth.getUser();
    const patientId = user?.username || '';
    return this.appointmentService.bookAppointment({ ...appointment, patientId });
  }

  cancelAppointment(id: string) {
    return this.appointmentService.cancelAppointment(id);
  }

  updateAppointment(id: string, updates: Partial<Appointment>) {
    return this.appointmentService.updateAppointment(id, updates);
  }
}
