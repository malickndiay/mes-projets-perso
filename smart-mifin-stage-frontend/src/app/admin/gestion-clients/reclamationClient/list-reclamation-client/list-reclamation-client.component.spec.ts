import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListReclamationClientComponent } from './list-reclamation-client.component';

describe('ListReclamationClientComponent', () => {
  let component: ListReclamationClientComponent;
  let fixture: ComponentFixture<ListReclamationClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListReclamationClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListReclamationClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
