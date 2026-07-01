import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsignacionNomenclaturaComponent } from './asignacion-nomenclatura.component';

describe('AsignacionNomenclaturaComponent', () => {
  let component: AsignacionNomenclaturaComponent;
  let fixture: ComponentFixture<AsignacionNomenclaturaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AsignacionNomenclaturaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AsignacionNomenclaturaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
