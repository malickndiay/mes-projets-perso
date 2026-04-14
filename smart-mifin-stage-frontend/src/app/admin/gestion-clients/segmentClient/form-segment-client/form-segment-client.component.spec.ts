import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSegmentClientComponent } from './form-segment-client.component';

describe('FormSegmentClientComponent', () => {
  let component: FormSegmentClientComponent;
  let fixture: ComponentFixture<FormSegmentClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormSegmentClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormSegmentClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
