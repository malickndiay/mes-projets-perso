import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListRestructurationComponent } from './list-restructuration.component';

describe('ListRestructurationComponent', () => {
  let component: ListRestructurationComponent;
  let fixture: ComponentFixture<ListRestructurationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListRestructurationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListRestructurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
