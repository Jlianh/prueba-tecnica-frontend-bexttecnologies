import { TestBed } from '@angular/core/testing';

import { Departament } from './departament';

describe('Departament', () => {
  let service: Departament;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Departament);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
