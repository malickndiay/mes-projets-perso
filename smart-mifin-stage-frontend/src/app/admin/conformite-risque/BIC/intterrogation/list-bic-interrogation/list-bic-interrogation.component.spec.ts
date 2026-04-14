import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListBicInterrogationComponent } from './list-bic-interrogation.component';

describe('ListBicInterrogationComponent', () => {
  let component: ListBicInterrogationComponent;
  let fixture: ComponentFixture<ListBicInterrogationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListBicInterrogationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListBicInterrogationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
