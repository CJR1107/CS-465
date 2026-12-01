import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
    selector: 'app-trip-list',
    standalone: false,
    templateUrl: './trip-list.html',
    styleUrl: './trip-list.css'
})
export class TripList implements OnInit {
    trips: Trip[] = [];
    message = '';

    constructor(
        private service: TripData,
        private changes: ChangeDetectorRef
    ) {}

    ngOnInit(): void {
        this.loadTrips();
    }

    loadTrips(): void {
        this.service.getTrips().subscribe({
            next: trips => {
                this.trips = trips;
                this.changes.markForCheck();
            },
            error: () => {
                this.message = 'Unable to load trips.';
                this.changes.markForCheck();
            }
        });
    }
}
