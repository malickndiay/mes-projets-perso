import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSuiviVisiteTerrainComponent } from './form-suivi-visite-terrain.component';

describe('FormSuiviVisiteTerrainComponent', () => {
  let component: FormSuiviVisiteTerrainComponent;
  let fixture: ComponentFixture<FormSuiviVisiteTerrainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormSuiviVisiteTerrainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormSuiviVisiteTerrainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
