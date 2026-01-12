import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CountryService } from '../../service/country';
import { switchMap, throwError, Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
    selector: 'app-countries-create',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule],
    templateUrl: './countries-create.component.html',
    styleUrls: ['./countries-create.component.css'],
})
export class CountriesCreateComponent implements OnInit {
    countryForm!: FormGroup;
    isEditing = false;
    countryId!: number;
    country: any;
    submitted = false;

    constructor(
        private formBuilder: FormBuilder,
        private countryService: CountryService,
        private activatedRouter: ActivatedRoute,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.initializeForm();

        this.activatedRouter.params.subscribe(params => {
            this.countryId = params['id'];
            if (this.countryId) {
                this.isEditing = true;
                this.getCountryData(this.countryId);
            }
        });
    }

    private initializeForm(): void {
        this.countryForm = this.formBuilder.group({
            name: ['', [Validators.required, Validators.minLength(3)]]
        });
    }

    onSubmit(): void {
        this.submitted = true;
        console.log(this.country);
        if (this.countryForm.valid) {
            console.log('Formulario enviado:', this.countryForm.value);
            const countryName = this.countryForm.value.name;
            this.getFlagUrl(countryName).pipe(
                switchMap((flagData: any) => {
                    const flagUrl = flagData[0].flags.png; // Ajusta esto según la estructura real de los datos
                    if (this.isEditing && this.countryId) {
                        const countryData = {
                            id: this.countryId,
                            name: countryName,
                            flag: flagUrl,
                        };
                        return this.countryService.editCountry(this.countryId, countryData);
                    } else {
                        const countryData = {
                            name: countryName,
                            flag: flagUrl,
                        };
                        return this.countryService.createCountry(countryData);
                    }
                }),
                catchError((error) => {
                    console.error('Error al obtener la bandera o realizar la operacion:', error);
                    return throwError(() => error);
                })
            ).subscribe({
                next: (response) => {
                    console.log('País guardado:', response);
                    this.router.navigate(['/countries/list']);
                }
            });
            this.countryForm.reset();
            this.submitted = false;
        }
    }

    getCountryData(id: number): void {
        if (this.isEditing) {
            this.countryService.getCountry(id).subscribe({
                next: (data) => {
                    this.country = data.data;
                    console.log('Datos del país para editar:', this.country);
                    this.countryForm.patchValue({
                        name: this.country.name
                    });
                }
            });
        }
    }

    getFlagUrl(name: string): Observable<any> {
        return this.countryService.getCountryFlag(name);
    }

    get f() {
        return this.countryForm.controls;
    }
}
