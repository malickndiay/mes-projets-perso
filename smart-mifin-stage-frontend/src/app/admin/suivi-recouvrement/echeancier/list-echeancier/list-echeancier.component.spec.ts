import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEcheancierComponent } from './list-echeancier.component';

describe('ListEcheancierComponent', () => {
  let component: ListEcheancierComponent;
  let fixture: ComponentFixture<ListEcheancierComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListEcheancierComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListEcheancierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
