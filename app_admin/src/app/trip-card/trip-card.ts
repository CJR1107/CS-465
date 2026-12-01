import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
    selector: 'app-trip-card',
    standalone: false,
    templateUrl: './trip-card.html',
    styleUrl: './trip-card.css'
})
export class TripCard {
    @Input() trip!: Trip;
    @Output() removed = new EventEmitter<void>();

    constructor(private service: TripData) {}

    deleteTrip(): void {
        if (!confirm('Delete this trip?')) return;

        this.service.deleteTrip(this.trip.code).subscribe({
            next: () => this.removed.emit(),
            error: () => alert('Unable to delete trip.')
        });
    }
}
