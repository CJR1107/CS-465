import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
    selector: 'app-add-trip',
    standalone: false,
    templateUrl: './add-trip.html',
    styleUrl: './add-trip.css'
})
export class AddTrip {
    title = 'Add Trip';
    message = '';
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
        private router: Router,
        private changes: ChangeDetectorRef
    ) {}

    save(): void {
        this.service.addTrip(this.trip).subscribe({
            next: () => this.router.navigate(['/']),
            error: () => {
                this.message = 'Unable to save trip.';
                this.changes.markForCheck();
            }
        });
    }
}
