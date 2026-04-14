import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAmortissementComponent } from './list-amortissement.component';

describe('ListAmortissementComponent', () => {
  let component: ListAmortissementComponent;
  let fixture: ComponentFixture<ListAmortissementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListAmortissementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListAmortissementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
