import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListDocierContencieuxComponent } from './list-docier-contencieux.component';

describe('ListDocierContencieuxComponent', () => {
  let component: ListDocierContencieuxComponent;
  let fixture: ComponentFixture<ListDocierContencieuxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListDocierContencieuxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListDocierContencieuxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
