import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListGroupesolidariteComponent } from './list-groupesolidarite.component';

describe('ListGroupesolidariteComponent', () => {
  let component: ListGroupesolidariteComponent;
  let fixture: ComponentFixture<ListGroupesolidariteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListGroupesolidariteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListGroupesolidariteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
