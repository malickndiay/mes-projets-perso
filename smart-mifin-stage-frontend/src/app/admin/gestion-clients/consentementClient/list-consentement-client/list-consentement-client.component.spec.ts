import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListConsentementClientComponent } from './list-consentement-client.component';

describe('ListConsentementClientComponent', () => {
  let component: ListConsentementClientComponent;
  let fixture: ComponentFixture<ListConsentementClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListConsentementClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListConsentementClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
