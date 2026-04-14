import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListClientsSanctionnesComponent } from './list-clients-sanctionnes.component';

describe('ListClientsSanctionnesComponent', () => {
  let component: ListClientsSanctionnesComponent;
  let fixture: ComponentFixture<ListClientsSanctionnesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListClientsSanctionnesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListClientsSanctionnesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
