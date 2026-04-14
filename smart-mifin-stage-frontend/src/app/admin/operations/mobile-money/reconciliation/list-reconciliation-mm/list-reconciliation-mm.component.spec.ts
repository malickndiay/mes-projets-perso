import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListReconciliationMmComponent } from './list-reconciliation-mm.component';

describe('ListReconciliationMmComponent', () => {
  let component: ListReconciliationMmComponent;
  let fixture: ComponentFixture<ListReconciliationMmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListReconciliationMmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListReconciliationMmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
