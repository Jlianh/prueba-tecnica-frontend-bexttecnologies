import { Component, OnInit, OnDestroy, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { DepartamentService } from '../../service/departament';
import { Router } from '@angular/router';

@Component({
  selector: 'app-departments-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './departments-list.component.html',
  styleUrls: ['./departments-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DepartmentsListComponent implements OnInit, OnDestroy {
  departments: any[] = [];
  private destroy$ = new Subject<void>();

  constructor(
    private departamentService: DepartamentService,
    private cdr: ChangeDetectorRef,
    private router: Router) {}

  ngOnInit(): void {
    this.loadDepartaments();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  deleteDepartament(id: number): void {
    this.departamentService.deleteDepartament(id).subscribe({
      next: (response) => {
        if (response.statusCode === 409) {
          window.alert(response.message);
        } else {
          console.log('Departamento eliminado:', response);
          this.loadDepartaments();
        }
        },
        error: (error) => {
            console.error('Error al eliminar el departamento:', error);
        }
    });
  }

  editDepartament(id: number): void {
    this.router.navigate(['/departments/create/', id]);
  }

  private loadDepartaments(): void {
    this.departamentService.getDepartaments()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
            this.departments = data.data || [];
            this.cdr.markForCheck();
        },
        error: (error) => {
          console.error('Error al obtener la lista de departamentos:', error);
        }
      });
  }
}
