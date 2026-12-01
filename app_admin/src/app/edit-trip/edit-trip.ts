import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
    selector: 'app-edit-trip',
    standalone: false,
    templateUrl: './edit-trip.html',
    styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {
    title = 'Edit Trip';
    message = '';
    originalCode = '';
    trip: Trip = {
        code: '',
        name: '',
        length: '',
        start: '',
        resort: '',
        perPerson: '',
        image: '',
        description: ''
    };

    constructor(
        private service: TripData,
        private route: ActivatedRoute,
        private router: Router,
        private changes: ChangeDetectorRef
    ) {}

    ngOnInit(): void {
        this.originalCode = this.route.snapshot.paramMap.get('code') || '';

        this.service.getTrip(this.originalCode).subscribe({
            next: trips => {
                if (trips.length) {
                    this.trip = {
                        ...trips[0],
                        start: trips[0].start.slice(0, 10)
                    };
                }
                this.changes.markForCheck();
            },
            error: () => {
                this.message = 'Unable to retrieve trip.';
                this.changes.markForCheck();
            }
        });
    }

    save(): void {
        this.service.updateTrip(this.originalCode, this.trip).subscribe({
            next: () => this.router.navigate(['/']),
            error: () => {
                this.message = 'Unable to update trip.';
                this.changes.markForCheck();
            }
        });
    }
}
