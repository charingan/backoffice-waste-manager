import { Location } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { TrashCategoryService } from '../../../services/trash-category.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css'
})
export class CategoryListComponent implements OnInit{

  listOfCategories =  signal<any[]>([])
  nameCategory:any
  colors = ['magenta', 'red', 'volcano', 'orange', 'gold', 'lime', 'green', 'cyan', 'blue', 'geekblue', 'purple']

  categoryForm!:FormGroup


  private location = inject(Location)
  private fb = inject(FormBuilder)
  private categoryService = inject(TrashCategoryService)

  constructor()
  {
    this.categoryForm = this.fb.group({
      name : [null , [Validators.required]]
    })
  }


  ngOnInit(): void {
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
    return this.colors[Math.floor(Math.random() * this.colors.length)];
  }


  isVisible = false;

  showModal(): void {
    this.isVisible = true;
  }

  handleOk(): void {
    console.log(this.categoryForm.value);
    if (this.categoryForm.valid) {
      const nameCategory = this.categoryForm.controls['name'].value

      this.categoryService.postCategory(nameCategory).subscribe({
        next: (response) => {
          this.listOfCategories.update(categories => [...categories, response]);
          this.isVisible = false;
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

}
