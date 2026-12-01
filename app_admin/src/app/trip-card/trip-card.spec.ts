import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingModule } from "@angular/router/testing";
import { CommonModule } from '@angular/common';
import { TripCard } from './trip-card';
import { TripData } from '../services/trip-data';

describe('TripCard', () => {
    it('displays trip information', async () => {
        await TestBed.configureTestingModule({
            declarations: [TripCard],
            imports: [CommonModule, RouterTestingModule],
            providers: [
                provideRouter([]),
                { provide: TripData, useValue: {} }
            ]
        }).compileComponents();

        const fixture = TestBed.createComponent(TripCard);

        fixture.componentRef.setInput('trip', {
            code: 'TEST01',
            name: 'Hawaii Vacation',
            length: '5 nights',
            start: '2027-04-15',
            resort: 'Maui Beach Resort',
            perPerson: '1499.00',
            image: '/images/bali.svg',
            description: 'Beach vacation'
        });

        fixture.detectChanges();

        expect(fixture.nativeElement.textContent)
            .toContain('Hawaii Vacation');
        expect(fixture.nativeElement.textContent)
            .toContain('1499.00');
    });
});
