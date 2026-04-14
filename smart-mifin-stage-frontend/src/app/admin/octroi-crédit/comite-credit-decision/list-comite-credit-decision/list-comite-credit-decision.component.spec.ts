import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListComiteCreditDecisionComponent } from './list-comite-credit-decision.component';

describe('ListComiteCreditDecisionComponent', () => {
  let component: ListComiteCreditDecisionComponent;
  let fixture: ComponentFixture<ListComiteCreditDecisionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListComiteCreditDecisionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListComiteCreditDecisionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
