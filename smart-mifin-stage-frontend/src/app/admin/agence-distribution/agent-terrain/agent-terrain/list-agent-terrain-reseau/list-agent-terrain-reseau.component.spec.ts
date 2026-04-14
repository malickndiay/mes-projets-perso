import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAgentTerrainReseauComponent } from './list-agent-terrain-reseau.component';

describe('ListAgentTerrainReseauComponent', () => {
  let component: ListAgentTerrainReseauComponent;
  let fixture: ComponentFixture<ListAgentTerrainReseauComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListAgentTerrainReseauComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListAgentTerrainReseauComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
