import { Location } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { KioskService } from '../../../services/kiosk.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-kiosk-list',
  templateUrl: './kiosk-list.component.html',
  styleUrl: './kiosk-list.component.css'
})
export class KioskListComponent {

  private location = inject(Location)
  private kioskService = inject(KioskService)
  private fb = inject(FormBuilder)
  listOfKiosks =  signal<any[]>([])   
  kioskForm!:FormGroup
  

  constructor() 
  {
    this.kioskForm = this.fb.group({
      kioskNumber : [null , [Validators.required]],
      location : [null , [Validators.required]],
    })
  }


  ngOnInit(): void {
    this.kioskService.getKiosks().subscribe({
      next: (response) => {
        this.listOfKiosks.set(response)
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
    console.log(this.kioskForm.value);
    if (this.kioskForm.valid) {


      const newKiosk = {
        kioskNumber: String(this.kioskForm.controls['kioskNumber'].value),
        location: this.kioskForm.controls['location'].value
      }

      this.kioskService.postKiosk(newKiosk).subscribe({
        next: (response) => {
          console.log(response);
          this.listOfKiosks.update(kiosks => [...kiosks, newKiosk]);
          this.isVisible = false;
        },
        error: (error) => {
          console.log("Error: ",error);
        }
      })
    } else {
      Object.values(this.kioskForm.controls).forEach(control => {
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
