import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormRapportFinJourneeComponent } from './form-rapport-fin-journee.component';

describe('FormRapportFinJourneeComponent', () => {
  let component: FormRapportFinJourneeComponent;
  let fixture: ComponentFixture<FormRapportFinJourneeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormRapportFinJourneeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormRapportFinJourneeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
