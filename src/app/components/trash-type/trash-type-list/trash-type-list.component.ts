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


  pageIndex = 1;
  pageSize = 5;
  total = 0;
  allData: any[] = [];
  displayData: any[] = [];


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
      points : [null , [Validators.required]],
      value : [null , [Validators.required]],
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
        console.log(response);
        
        this.listOfTrashTypes.set(response)
        this.allData = response;
        this.updateDisplayData();
      },
      error: (error) => {
        console.log("Error :",error);
      }
    })
  }

  updateDisplayData(): void {
    const startIndex = (this.pageIndex - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.displayData = this.allData.slice(startIndex, endIndex);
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

  
  onPageChange(index: number): void {
    this.pageIndex = index;
    this.updateDisplayData();
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.pageIndex = 1; // reset to first page
    this.updateDisplayData();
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
          console.log(response);

          const trashTypeWithPrice = {
            value : 1,
            effectiveFrom : new Date().toISOString(),
            point : Number.parseFloat(this.trashTypeForm.controls['points'].value),
            dirhams : Number.parseFloat(this.trashTypeForm.controls['value'].value),
            wasteTypeId : this.trashTypeForm.controls['trashCategory'].value
          }
          this.trashTypeService.postPriceForTrashType(trashTypeWithPrice).subscribe({
            next : (secondResponse) => {
              console.log(secondResponse);
              const addedTrashType = {
                name : this.trashTypeForm.controls['name'].value,
                unit : Number.parseInt(this.trashTypeForm.controls['unit'].value) ==0 ? 'Kg' : 'Unit',
                gatogoreId : this.trashTypeForm.controls['trashCategory'].value,
                prices : [
                  {
                    value: 1,
                    effectiveFrom: "2025-05-12T14:47:22.049096Z",
                    point: 10,
                    dirhams: 1,
                  }
                ]
              }
              this.listOfTrashTypes.update(oldTrashType => [...oldTrashType,addedTrashType])
              this.isVisible = false;
            },
            error : (secondError) => {
              console.log(secondError);
            }
          })
          
          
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
