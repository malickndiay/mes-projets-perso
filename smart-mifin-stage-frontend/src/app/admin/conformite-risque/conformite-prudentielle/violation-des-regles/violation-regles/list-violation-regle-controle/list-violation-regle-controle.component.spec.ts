import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListViolationRegleControleComponent } from './list-violation-regle-controle.component';

describe('ListViolationRegleControleComponent', () => {
  let component: ListViolationRegleControleComponent;
  let fixture: ComponentFixture<ListViolationRegleControleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListViolationRegleControleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListViolationRegleControleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
