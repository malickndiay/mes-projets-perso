import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListDecisionLbcftComponent } from './list-decision-lbcft.component';

describe('ListDecisionLbcftComponent', () => {
  let component: ListDecisionLbcftComponent;
  let fixture: ComponentFixture<ListDecisionLbcftComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListDecisionLbcftComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListDecisionLbcftComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
