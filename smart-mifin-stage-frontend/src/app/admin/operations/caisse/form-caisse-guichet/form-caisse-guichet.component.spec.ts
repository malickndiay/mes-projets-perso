import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCaisseGuichetComponent } from './form-caisse-guichet.component';

describe('FormCaisseGuichetComponent', () => {
  let component: FormCaisseGuichetComponent;
  let fixture: ComponentFixture<FormCaisseGuichetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormCaisseGuichetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormCaisseGuichetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
