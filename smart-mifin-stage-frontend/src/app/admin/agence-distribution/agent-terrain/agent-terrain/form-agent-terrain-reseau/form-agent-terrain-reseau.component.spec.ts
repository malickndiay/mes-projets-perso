import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAgentTerrainReseauComponent } from './form-agent-terrain-reseau.component';

describe('FormAgentTerrainReseauComponent', () => {
  let component: FormAgentTerrainReseauComponent;
  let fixture: ComponentFixture<FormAgentTerrainReseauComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormAgentTerrainReseauComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormAgentTerrainReseauComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
