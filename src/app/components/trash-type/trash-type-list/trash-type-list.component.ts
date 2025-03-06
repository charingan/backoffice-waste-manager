import { Component, inject, signal } from '@angular/core';
import { TrashTypeService } from '../../../services/trashType.service';
import { Location } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TrashCategoryService } from '../../../services/trash-category.service';

@Component({
  selector: 'app-trash-type-list',
  templateUrl: './trash-type-list.component.html',
  styleUrl: './trash-type-list.component.css'
})
export class TrashTypeListComponent {
  trashTypeForm!:FormGroup
  listOfTrashTypes = signal<any[]>([])
  units:any[] = ['unit' , 'kg']
  categories:any[] = []


  private location = inject(Location)
  private fb = inject(FormBuilder)
  private trashTypeService = inject(TrashTypeService)
  private categoryService = inject(TrashCategoryService)

  constructor()
  {
    this.trashTypeForm = this.fb.group({
      name : [null , [Validators.required]],
      unit : [null , [Validators.required]],
      trashCategory : [null , [Validators.required]],
    })
  }


  ngOnInit(): void {

    this.getListTrashTypes()
    this.getListCategories()

  }

  private getListTrashTypes()
  {
    this.trashTypeService.getAll().subscribe({
      next: (response) => {
        this.listOfTrashTypes.set(response)
      },
      error: (error) => {
        console.log("Error :",error);
      }
    })
  }

  private getListCategories()
  {
    this.categoryService.getCategories().subscribe({
      next: (response) => {
        this.categories = response
      },
      error: (error) => {
        console.log("Error :",error);
      }
    })
  }



  cancel()
  {
    this.location.back()
  }


  isVisible = false;

  showModal(): void {
    this.isVisible = true;
  }

  handleOk(): void {
    if (this.trashTypeForm.valid) {
      const trashType = {
        name : this.trashTypeForm.controls['name'].value,
        unit : Number.parseInt(this.trashTypeForm.controls['unit'].value),
        gatogoreId : this.trashTypeForm.controls['trashCategory'].value,
      }
      console.log(trashType);
      this.trashTypeService.postTrashType(trashType).subscribe({
        next: (response) => {
          const addedTrashType = {
            name : this.trashTypeForm.controls['name'].value,
            unit : Number.parseInt(this.trashTypeForm.controls['unit'].value) ==0 ? 'Kg' : 'Unit',
            gatogoreId : this.trashTypeForm.controls['trashCategory'].value,
          }
          this.listOfTrashTypes.update(oldTrashType => [...oldTrashType,addedTrashType])
          this.isVisible = false;
        },
        error: (error) => {
          console.log("Error: ",error);
        }
      })
    } else {
      Object.values(this.trashTypeForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }

  handleCancel(): void {
    console.log('Button cancel clicked!');
    this.isVisible = false;
  }



}
