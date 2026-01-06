import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroV2Component } from './hero-v2.component';

describe('HeroV2Component', () => {
  let component: HeroV2Component;
  let fixture: ComponentFixture<HeroV2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroV2Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HeroV2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
