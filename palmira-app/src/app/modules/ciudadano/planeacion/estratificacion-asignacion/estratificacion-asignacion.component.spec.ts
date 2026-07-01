import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstratificacionAsignacionComponent } from './estratificacion-asignacion.component';

describe('EstratificacionAsignacionComponent', () => {
  let component: EstratificacionAsignacionComponent;
  let fixture: ComponentFixture<EstratificacionAsignacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EstratificacionAsignacionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EstratificacionAsignacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
