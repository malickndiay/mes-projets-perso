import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormListeClientsComponent } from './form-liste-clients.component';

describe('FormListeClientsComponent', () => {
  let component: FormListeClientsComponent;
  let fixture: ComponentFixture<FormListeClientsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormListeClientsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormListeClientsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
