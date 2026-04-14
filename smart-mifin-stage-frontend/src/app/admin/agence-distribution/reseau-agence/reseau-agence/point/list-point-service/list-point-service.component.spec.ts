import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPointServiceComponent } from './list-point-service.component';

describe('ListPointServiceComponent', () => {
  let component: ListPointServiceComponent;
  let fixture: ComponentFixture<ListPointServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListPointServiceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListPointServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
