import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListMembreGroupeComponent } from './list-membre-groupe.component';

describe('ListMembreGroupeComponent', () => {
  let component: ListMembreGroupeComponent;
  let fixture: ComponentFixture<ListMembreGroupeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListMembreGroupeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListMembreGroupeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
