import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroV1Component } from './hero-v1.component';

describe('HeroV1Component', () => {
  let component: HeroV1Component;
  let fixture: ComponentFixture<HeroV1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroV1Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HeroV1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
