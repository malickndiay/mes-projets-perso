import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListSuiviCreditComponent } from './list-suivi-credit.component';

describe('ListSuiviCreditComponent', () => {
  let component: ListSuiviCreditComponent;
  let fixture: ComponentFixture<ListSuiviCreditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListSuiviCreditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListSuiviCreditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
