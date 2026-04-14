import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAvancePretPersonnelComponent } from './list-avance-pret-personnel.component';

describe('ListAvancePretPersonnelComponent', () => {
  let component: ListAvancePretPersonnelComponent;
  let fixture: ComponentFixture<ListAvancePretPersonnelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListAvancePretPersonnelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListAvancePretPersonnelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
