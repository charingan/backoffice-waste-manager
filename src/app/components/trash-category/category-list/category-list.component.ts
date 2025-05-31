import { Location } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, inject, OnInit, signal } from '@angular/core';
import { TrashCategoryService } from '../../../services/trash-category.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpHeaders } from '@angular/common/http';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryListComponent implements OnInit{

  listOfCategories =  signal<any[]>([])
  nameCategory:any
  colors = ['magenta', 'red', 'volcano', 'orange', 'gold', 'lime', 'green', 'cyan', 'blue', 'geekblue', 'purple']

  categoryForm!:FormGroup


  private location = inject(Location)
  private fb = inject(FormBuilder)
  private categoryService = inject(TrashCategoryService)
  private notificationService = inject(NotificationService)


  constructor()
  {
    this.categoryForm = this.fb.group({
      name : [null , [Validators.required]]
    })
  }


  ngOnInit(): void {
    this.getCategoriesList()
  }

  getCategoriesList()
  {
    this.categoryService.getCategories().subscribe({
      next: (response) => {
        this.listOfCategories.set(response)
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

  getRandomColor(): string {
    const randomNum = this.generateRandomNumber(0, this.colors.length - 1);
    return this.colors[randomNum]
  }

  generateRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }


  isVisible = false;

  showModal(): void {
    this.isVisible = true;
    this.categoryForm.controls['name'].patchValue(null)
  }

  handleOk(): void {
    console.log(this.categoryForm.value);
    if (this.categoryForm.valid) {


      const nameCategory = {
        name: this.categoryForm.controls['name'].value
      }

      this.categoryService.postCategory(nameCategory).subscribe({
        next: (response) => {
          this.listOfCategories.update(categories => [...categories, nameCategory]);
          this.isVisible = false;
          this.getCategoriesList()
        },
        error: (error) => {
          console.log("Error: ",error);
        }
      })
    } else {
      Object.values(this.categoryForm.controls).forEach(control => {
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

  deleteTrashCategory(id)
  {
    console.log(id);
    this.categoryService.deleteCategory(id).subscribe({
      next : (response) => {
        console.log(response);
        this.notificationService.notify(this.notificationService.messages.success, "La category a été supprimé avec success", "Category supprimé!");
        this.getCategoriesList()
      },
      error : (error) => {
        this.notificationService.notify(this.notificationService.messages.error, "La category a n'été pas supprimé", "Category pas supprimé!");
      }
    })
  }

  isEditModalVisible : boolean = false
  editedCategory : any
  showEditModal(id , CategoryName)
  {
    this.editedCategory = id
    this.isEditModalVisible = true
    this.categoryForm.controls['name'].patchValue(CategoryName)
  }


  handleEditOk()
  {
    const newData = {
      id : this.editedCategory,
      name : this.categoryForm.controls['name'].value,
    }
    console.log('New data : ',newData);
    

    this.categoryService.updateCategory(newData).subscribe({
      next : (response) => {
        console.log(response);
        this.notificationService.notify(this.notificationService.messages.success, "Category a été modifié avec success", "Category modifié!");
        this.isEditModalVisible = false
        this.getCategoriesList()
      },
      error : (error) => {
        console.log("Error : ",error);
        this.notificationService.notify(this.notificationService.messages.error, "Category a n'été pas modifié", "Category pas modifié!");
        this.isEditModalVisible = false
      }
    })
  }

  handleEditCancel()
  {
    this.isEditModalVisible = false
  }

}
