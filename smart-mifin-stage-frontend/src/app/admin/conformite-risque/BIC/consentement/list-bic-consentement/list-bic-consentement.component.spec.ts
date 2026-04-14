import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListBicConsentementComponent } from './list-bic-consentement.component';

describe('ListBicConsentementComponent', () => {
  let component: ListBicConsentementComponent;
  let fixture: ComponentFixture<ListBicConsentementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListBicConsentementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListBicConsentementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
