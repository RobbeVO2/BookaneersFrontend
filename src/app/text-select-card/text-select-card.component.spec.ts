import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextSelectCardComponent } from './text-select-card.component';

describe('TextSelectCardComponent', () => {
  let component: TextSelectCardComponent;
  let fixture: ComponentFixture<TextSelectCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextSelectCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextSelectCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
