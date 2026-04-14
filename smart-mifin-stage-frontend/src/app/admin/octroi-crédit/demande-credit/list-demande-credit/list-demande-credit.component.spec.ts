import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListDemandeCreditComponent } from './list-demande-credit.component';

describe('ListDemandeCreditComponent', () => {
  let component: ListDemandeCreditComponent;
  let fixture: ComponentFixture<ListDemandeCreditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListDemandeCreditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListDemandeCreditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
