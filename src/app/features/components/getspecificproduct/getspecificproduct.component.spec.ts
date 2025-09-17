import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetSpecificProductComponent } from './getspecificproduct.component';

describe('GetspecificproductComponent', () => {
  let component: GetSpecificProductComponent;
  let fixture: ComponentFixture<GetSpecificProductComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetSpecificProductComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetSpecificProductComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
