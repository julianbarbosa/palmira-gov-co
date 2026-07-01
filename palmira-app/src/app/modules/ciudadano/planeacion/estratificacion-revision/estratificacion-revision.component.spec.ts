import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstratificacionRevisionComponent } from './estratificacion-revision.component';

describe('EstratificacionRevisionComponent', () => {
  let component: EstratificacionRevisionComponent;
  let fixture: ComponentFixture<EstratificacionRevisionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EstratificacionRevisionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EstratificacionRevisionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
