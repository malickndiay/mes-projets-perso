import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormHistoriqueCommunicationComponent } from './form-historique-communication.component';

describe('FormHistoriqueCommunicationComponent', () => {
  let component: FormHistoriqueCommunicationComponent;
  let fixture: ComponentFixture<FormHistoriqueCommunicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormHistoriqueCommunicationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormHistoriqueCommunicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
