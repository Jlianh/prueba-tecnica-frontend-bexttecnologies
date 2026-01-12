import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CountryService } from '../../service/country';
import { Router } from '@angular/router';

@Component({
  selector: 'app-countries-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './countries-list.component.html',
  styleUrls: ['./countries-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CountriesListComponent implements OnInit, OnDestroy {
  countries: any[] = [];
  private destroy$ = new Subject<void>();

  constructor(
    private countryService: CountryService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadCountries();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  deleteCountry(id: number): void {
    this.countryService.deleteCountry(id).subscribe({
      next: (response) => {
        if (response.statusCode === 409) {
          window.alert(response.message);
        } else {
          console.log('País eliminado:', response);
          this.loadCountries();
        }
      },
      error: (error) => {
        console.error('Error al eliminar el país:', error);
      }
    });
  }

  private loadCountries(): void {
    this.countryService.getCountries()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.countries = data.data || [];
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error('Error al obtener la lista de países:', error);
        }
      });
  }

  editCountry(id: number): void {
    this.router.navigate(['/countries/create', id]);
    console.log('Editar país con ID:', id);
  }
}
