import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAlerteLbcftComponent } from './list-alerte-lbcft.component';

describe('ListAlerteLbcftComponent', () => {
  let component: ListAlerteLbcftComponent;
  let fixture: ComponentFixture<ListAlerteLbcftComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListAlerteLbcftComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListAlerteLbcftComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
