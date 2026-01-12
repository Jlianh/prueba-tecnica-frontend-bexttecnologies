import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { defer, takeUntil, switchMap, Subject } from 'rxjs';
import { DepartamentService } from '../../service/departament';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { CityService } from '../../service/city';

@Component({
    selector: 'app-cities-create',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule],
    templateUrl: './cities-create.component.html',
    styleUrls: ['./cities-create.component.css']
})
export class CitiesCreateComponent implements OnInit, OnDestroy {
    cityForm: FormGroup;
    cityId!: number;
    isEditing = false;
    city: any;
    departaments: any[] = [];
    submitted = false;
    private destroy$ = new Subject<void>();

    constructor(private formBuilder: FormBuilder,
        private departamentService: DepartamentService,
        private activatedRouter: ActivatedRoute,
        private router: Router, private cdr: ChangeDetectorRef,
        private cityService: CityService) {
            this.cityForm = this.formBuilder.group({
                name: ['', [Validators.required, Validators.minLength(3)]],
                departamentId: ['', Validators.required],
            });
        }

        ngOnInit(): void {
            this.loadDepartamentsAndCheckParams();
        }

        ngOnDestroy(): void {
            this.destroy$.next();
            this.destroy$.complete();
        }

    private loadDepartamentsAndCheckParams(): void {
        defer(() => this.departamentService.getDepartaments())
            .pipe(
                takeUntil(this.destroy$),
                switchMap((departamentsData) => {
                    this.departaments = departamentsData.data || [];
                    this.cdr.markForCheck();
                    return this.activatedRouter.params;
                })
            )
            .subscribe({
                next: (params) => {
                    this.cityId = params['id'];
                    if (this.cityId) {
                        this.isEditing = true;
                        this.getCityData(this.cityId);
                    }
                },
                error: (error) => {
                    console.error('Error al cargar el departamento:', error);
                }
            });
    }

    private getCityData(id: number): void {
        defer(() => this.cityService.getCity(id))
            .pipe(takeUntil(this.destroy$))
            .subscribe({
                next: (data) => {
                    this.city = data.data;
                    this.cityForm.patchValue({
                        name: this.city.name,
                        departamentId: this.city.departamentId,
                    });
                    this.cdr.markForCheck();
                    console.log(this.cityForm.value);
                },
                error: (error) => {
                    console.error('Error al obtener los datos de la ciudad:', error);
                }
            });
    }

    onSubmit(): void {
       this.submitted = true;

        if (this.cityForm.valid) {
            if (this.isEditing && this.cityId) {
                const cityData = {
                    id: this.cityId,
                    name: this.cityForm.value.name,
                    departamentId: this.cityForm.value.departamentId
                };
                this.cityService.editCity(this.cityId, cityData)
                    .subscribe({
                        next: (response) => {
                            console.log('Ciudad actualizada:', response);
                            this.cityForm.reset();
                            this.submitted = false;
                            this.cdr.markForCheck();
                        },
                        error: (error) => {
                            console.error('Error al actualizar la ciudad:', error);
                        }
                    });
            } else {
                const cityData = {
                    name: this.cityForm.value.name,
                    departamentId: this.cityForm.value.departamentId
                };
                this.cityService.createCity(cityData)
                    .subscribe({
                        next: (response) => {
                            console.log('Ciudad creada:', response);
                            this.cityForm.reset();
                            this.submitted = false;
                            this.cdr.markForCheck();
                        },
                        error: (error) => {
                            console.error('Error al crear la ciudad:', error);
                        }
                    });
            }
            this.router.navigate(['/cities/list']);
        }
    }

    get f() {
        return this.cityForm.controls;
    }
}
