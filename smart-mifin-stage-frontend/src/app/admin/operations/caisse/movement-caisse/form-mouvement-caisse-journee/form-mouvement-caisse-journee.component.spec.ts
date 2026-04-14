import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormMouvementCaisseJourneeComponent } from './form-mouvement-caisse-journee.component';

describe('FormMouvementCaisseJourneeComponent', () => {
  let component: FormMouvementCaisseJourneeComponent;
  let fixture: ComponentFixture<FormMouvementCaisseJourneeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormMouvementCaisseJourneeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormMouvementCaisseJourneeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
