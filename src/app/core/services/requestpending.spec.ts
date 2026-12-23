import { TestBed } from '@angular/core/testing';
import { Requestpending } from './requestpending';

describe('Requestpending', () => {
  let service: Requestpending;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Requestpending);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
