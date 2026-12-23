import { TestBed } from '@angular/core/testing';
import { Allcorporate } from './allcorporate';

describe('Allcorporate', () => {
  let service: Allcorporate;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Allcorporate);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
