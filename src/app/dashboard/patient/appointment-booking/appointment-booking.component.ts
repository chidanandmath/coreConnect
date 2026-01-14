import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Appointment } from '../services/appointment.service';
import { PatientAppointmentService } from '../services/patient-appointment.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-appointment-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-booking.component.html',
  styleUrl: './appointment-booking.component.scss'
})
export class AppointmentBookingComponent implements OnInit {
  showBookingForm = false;
  appointments: Appointment[] = [];
  
  newAppointment = {
    doctorName: '',
    date: '',
    time: '',
    reason: ''
  };

  doctors = [
    { id: 'doc1', name: 'Dr. Sarah Johnson - Cardiologist' },
    { id: 'doc2', name: 'Dr. Michael Chen - Neurologist' },
    { id: 'doc3', name: 'Dr. Emily Rodriguez - General Practitioner' },
    { id: 'doc4', name: 'Dr. James Wilson - Orthopedist' }
  ];

  constructor(
    private appointmentService: PatientAppointmentService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.appointmentService.getAppointments().subscribe(
      appointments => this.appointments = appointments
    );
  }

  bookAppointment() {
    if (!this.newAppointment.doctorName || !this.newAppointment.date || 
        !this.newAppointment.time || !this.newAppointment.reason) {
      alert('Please fill all fields');
      return;
    }

    this.appointmentService.bookAppointment({
      doctorId: 'doc1',
      doctorName: this.newAppointment.doctorName,
      date: this.newAppointment.date,
      time: this.newAppointment.time,
      reason: this.newAppointment.reason,
      status: 'scheduled',
      // patientId will be attached by PatientAppointmentService
    } as Omit<Appointment, 'id'>);

    this.newAppointment = { doctorName: '', date: '', time: '', reason: '' };
    this.showBookingForm = false;
    alert('Appointment booked successfully!');
  }

  cancelAppointment(id: string) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      this.appointmentService.cancelAppointment(id);
    }
  }

  getStatusClass(status: string): string {
    return `status-${status}`;
  }
}
