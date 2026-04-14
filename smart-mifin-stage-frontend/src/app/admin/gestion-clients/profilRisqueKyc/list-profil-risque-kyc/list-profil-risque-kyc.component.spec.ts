import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListProfilRisqueKycComponent } from './list-profil-risque-kyc.component';

describe('ListProfilRisqueKycComponent', () => {
  let component: ListProfilRisqueKycComponent;
  let fixture: ComponentFixture<ListProfilRisqueKycComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListProfilRisqueKycComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListProfilRisqueKycComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
