import { Component } from '@angular/core';
import { Form, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { io, Socket } from 'socket.io-client';
import { NotificationService } from '../../services/notification.service';
import { Router } from '@angular/router';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { Location } from '@angular/common';
import { Observable, Subject, Subscription } from 'rxjs';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import * as $ from 'jquery';

@Component({
  selector: 'app-measure-trash',
  templateUrl: './measure-trash.component.html',
  styleUrl: './measure-trash.component.css',
})
export class MeasureTrashComponent {
  registrationForm!: FormGroup;
  isRegistering = false;

  qrData: string | null = null;
  weight;
  selectedWasteType = 'Plastique';
  wasteTypes = ['Plastique', 'Papier', 'Metaux', 'Verre'];
  wasteData: { type: string; weight: number }[] = [];

  socket!: Socket;

  constructor(
    private fb: FormBuilder,
    private location: Location,
    private notificationService: NotificationService,
    private route: Router
  ) {
    this.socket = io('ws://192.168.1.2:5000');
  }

  ngOnInit() {
    this.registrationForm = this.fb.group({
      trashWeight: [null, [Validators.required]],
      trashType: [null, [Validators.required]],
      clientFullName: [null, [Validators.required]],
      trashValidity: [null, [Validators.required]],
      trashReason: [null],
    });

    this.socket.on('connect', () =>
    {
      console.log('Socket connected: ', this.socket.id);
    });
    this.socket.on('get_weight', (data) =>
    {
      console.log(data);

      this.registrationForm.controls['trashWeight'].setValue(data.weight);
    });

  }
  delay(ms: number): Promise<void> {
    return new Promise<void>((resolve) => setTimeout(resolve, ms));
  }

  async generateReceipt() {
    await this.delay(0);
  
    const element = document.getElementById('receipt');
    if (!element) {
      console.error('Element not found');
      return;
    }
    await this.delay(0);
  
    const pdf = new jsPDF({
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
    });
  
    // Show the receipt element
    element.style.display = 'block';
  
    // Hide overflow
    document.body.style.overflow = 'hidden';
  
    // Capture the element as a canvas
    const canvas = await html2canvas(element, {
      scale: 4,
      useCORS: true,
      logging: false,
    });
  
    // Hide the receipt again
    element.style.display = 'none';
    document.body.style.overflow = 'auto';
  
    // Convert the canvas to an image
    const imgData = canvas.toDataURL('image/png');
  
    // Get the element's actual dimensions
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
  
    // Get PDF page dimensions
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
  
    // Calculate the aspect ratio to prevent stretching
    let newWidth = pdfWidth;
    let newHeight = (imgHeight * pdfWidth) / imgWidth;
  
    // If the new height is greater than the page height, scale it down again
    if (newHeight > pdfHeight) {
      newHeight = pdfHeight;
      newWidth = (imgWidth * pdfHeight) / imgHeight;
    }
  
    // Center the image
    const xOffset = (pdfWidth - newWidth) / 2;
    const yOffset = (pdfHeight - newHeight) / 2;
  
    // Add the image to the PDF
    pdf.addImage(imgData, 'PNG', xOffset, yOffset, newWidth, newHeight);
  
    // Generate and open the PDF
    const pdfBlob = pdf.output('blob');
    const pdfUrl = URL.createObjectURL(pdfBlob);
    window.open(pdfUrl, '_blank');
    window.location.reload();
  }
  

  cancel() {
    this.location.back();
  }

  async submitForm(): Promise<void> {
    this.generateReceipt();
    if (this.registrationForm.valid && !this.isRegistering) {
      this.isRegistering = true;
      const request = {};

      // await this.accountService.postUser(registerUserForm).toPromise();
      setTimeout(() => {
        this.notificationService.notify(
          this.notificationService.messages.success,
          'Creer',
          'Registration de poid'
        );
        this.route.navigate(['/user-manager/list']);
      }, 500);
      return;
    } else {
      Object.values(this.registrationForm.controls).forEach((control) => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}
