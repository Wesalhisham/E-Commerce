import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeadTagComponent } from './head-tag.component';

describe('HeadTagComponent', () => {
  let component: HeadTagComponent;
  let fixture: ComponentFixture<HeadTagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeadTagComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HeadTagComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
