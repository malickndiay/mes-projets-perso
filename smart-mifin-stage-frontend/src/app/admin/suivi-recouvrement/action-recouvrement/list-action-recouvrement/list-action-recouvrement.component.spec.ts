import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListActionRecouvrementComponent } from './list-action-recouvrement.component';

describe('ListActionRecouvrementComponent', () => {
  let component: ListActionRecouvrementComponent;
  let fixture: ComponentFixture<ListActionRecouvrementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListActionRecouvrementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListActionRecouvrementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
