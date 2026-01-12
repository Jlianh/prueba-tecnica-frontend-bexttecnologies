import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CountryService } from '../../service/country';
import { DepartamentService } from '../../service/departament';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, switchMap, takeUntil, defer } from 'rxjs';

@Component({
    selector: 'app-departments-create',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule],
    templateUrl: './departments-create.component.html',
    styleUrls: ['./departments-create.component.css'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DepartmentsCreateComponent implements OnInit, OnDestroy {
    departmentForm: FormGroup;
    departamentId!: number;
    isEditing = false;
    departament: any;
    countries: any[] = [];
    submitted = false;
    private destroy$ = new Subject<void>();

    constructor(
        private formBuilder: FormBuilder,
        private countryService: CountryService,
        private departmentService: DepartamentService,
        private activatedRouter: ActivatedRoute,
        private router: Router,
        private cdr: ChangeDetectorRef
    ) {
        this.departmentForm = this.formBuilder.group({
            name: ['', [Validators.required, Validators.minLength(3)]],
            countryId: ['', Validators.required]
        });
    }

    ngOnInit(): void {
        this.loadCountriesAndCheckParams();
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    private loadCountriesAndCheckParams(): void {
        defer(() => this.countryService.getCountries())
            .pipe(
                takeUntil(this.destroy$),
                switchMap((countriesData) => {
                    this.countries = countriesData.data || [];
                    this.cdr.markForCheck();
                    return this.activatedRouter.params;
                })
            )
            .subscribe({
                next: (params) => {
                    this.departamentId = params['id'];
                    if (this.departamentId) {
                        this.isEditing = true;
                        this.getDepartamentData(this.departamentId);
                    }
                },
                error: (error) => {
                    console.error('Error al cargar el departamento:', error);
                }
            });
    }

    onSubmit(): void {
        this.submitted = true;

        if (this.departmentForm.valid) {
            if (this.isEditing && this.departamentId) {
                const departamentData = {
                    id: this.departamentId,
                    name: this.departmentForm.value.name,
                    countryId: this.departmentForm.value.countryId
                };
                this.departmentService.editDepartament(this.departamentId, departamentData)
                    .subscribe({
                        next: (response) => {
                            console.log('Departamento actualizado:', response);
                            this.departmentForm.reset();
                            this.submitted = false;
                            this.cdr.markForCheck();
                        },
                        error: (error) => {
                            console.error('Error al actualizar el departamento:', error);
                        }
                    });
            } else {
                const departamentData = {
                    name: this.departmentForm.value.name,
                    countryId: this.departmentForm.value.countryId
                };
                this.departmentService.createDepartament(departamentData)
                    .subscribe({
                        next: (response) => {
                            console.log('Departamento creado:', response);
                            this.departmentForm.reset();
                            this.submitted = false;
                            this.cdr.markForCheck();
                        },
                        error: (error) => {
                            console.error('Error al crear el departamento:', error);
                        }
                    });
            }
            this.router.navigate(['/departments/list']);
        }
    }

    private getDepartamentData(id: number): void {
        defer(() => this.departmentService.getDepartament(id))
            .pipe(takeUntil(this.destroy$))
            .subscribe({
                next: (data) => {
                    this.departament = data.data;
                    this.departmentForm.patchValue({
                        name: this.departament.name,
                        countryId: this.departament.countryId
                    });
                    this.cdr.markForCheck();
                    console.log(this.departmentForm.value);
                },
                error: (error) => {
                    console.error('Error al obtener los datos del departamento:', error);
                }
            });
    }

    get f() {
        return this.departmentForm.controls;
    }
}
