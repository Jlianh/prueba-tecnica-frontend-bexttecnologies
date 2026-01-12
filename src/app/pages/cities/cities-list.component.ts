import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CityService } from '../../service/city';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cities-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cities-list.component.html',
  styleUrls: ['./cities-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CitiesListComponent implements OnInit, OnDestroy {
  cities: any[] = [];
  private destroy$ = new Subject<void>();

  constructor(
    private cityService: CityService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCities();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  deleteCity(id: number): void {
    this.cityService.deleteCity(id).subscribe({
      next: (response) => {
        console.log('Ciudad eliminada:', response);
        this.loadCities(); 
        },
        error: (error) => {
            console.error('Error al eliminar la ciudad:', error);
        }
    });
  }

  editCity(id: number): void {
    this.router.navigate(['/cities/create/', id]);
  }

  private loadCities(): void {
    this.cityService.getCities()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.cities = data.data || [];
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error('Error al obtener la lista de ciudades:', error);
        }
      });
  }
}
