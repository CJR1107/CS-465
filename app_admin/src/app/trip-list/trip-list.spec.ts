import { TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterModule, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { TripList } from './trip-list';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';

describe('TripList', () => {
    it('loads trips from the data service', async () => {
        const trips = [{
            code: 'TEST01',
            name: 'Hawaii Vacation',
            length: '5 nights',
            start: '2027-04-15',
            resort: 'Maui Beach Resort',
            perPerson: '1499.00',
            image: '/images/bali.svg',
            description: 'Beach vacation'
        }];

        await TestBed.configureTestingModule({
            declarations: [TripList, TripCard],
            imports: [CommonModule, RouterModule],
            providers: [
                provideRouter([]),
                {
                    provide: TripData,
                    useValue: { getTrips: () => of(trips) }
                }
            ]
        }).compileComponents();

        const fixture = TestBed.createComponent(TripList);
        fixture.detectChanges();

        expect(fixture.componentInstance.trips.length)
            .toBe(1);
        expect(fixture.nativeElement.textContent)
            .toContain('Hawaii Vacation');
    });
});
