import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FooterComponent } from './footer.component';
import { beforeEach, describe, expect, it } from 'vitest';

describe('FooterComponent', () => {
  let fixture: ComponentFixture<FooterComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [FooterComponent] }).compileComponents();
    fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();
  });
  
  it('renders the VelaStore brand', () => {
  expect(fixture.nativeElement.textContent).toContain('VelaStore');
});
});
