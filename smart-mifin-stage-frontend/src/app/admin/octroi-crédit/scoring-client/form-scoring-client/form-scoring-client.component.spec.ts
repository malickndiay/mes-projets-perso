import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormScoringClientComponent } from './form-scoring-client.component';

describe('FormScoringClientComponent', () => {
  let component: FormScoringClientComponent;
  let fixture: ComponentFixture<FormScoringClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormScoringClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormScoringClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
