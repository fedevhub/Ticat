import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditEquipment } from './edit-equipment';

describe('EditEquipment', () => {
  let component: EditEquipment;
  let fixture: ComponentFixture<EditEquipment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditEquipment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditEquipment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
