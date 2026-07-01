import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstratificacionAsignarVisitadorComponent } from './estratificacion-asignar-visitador.component';

describe('EstratificacionAsignarVisitadorComponent', () => {
  let component: EstratificacionAsignarVisitadorComponent;
  let fixture: ComponentFixture<EstratificacionAsignarVisitadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EstratificacionAsignarVisitadorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EstratificacionAsignarVisitadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
