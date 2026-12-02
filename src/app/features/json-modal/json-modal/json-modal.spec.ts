import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JsonModal } from './json-modal';

describe('JsonModal', () => {
  let component: JsonModal;
  let fixture: ComponentFixture<JsonModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JsonModal],
    }).compileComponents();

    fixture = TestBed.createComponent(JsonModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
