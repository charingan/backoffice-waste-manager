import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RewardService } from '../../../services/reward.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NotificationService } from '../../../services/notification.service';
import { Logger } from 'html2canvas/dist/types/core/logger';

@Component({
  selector: 'app-reward-list',
  templateUrl: './reward-list.component.html',
  styleUrl: './reward-list.component.css'
})
export class RewardListComponent implements OnInit {

  receiptList:any[]=[
  { id: 1, name: 'Bon d’achat Carrefour', pointsRequired: 100, dirhams: 50 },
  { id: 2, name: 'Bon d’achat Marjane', pointsRequired: 200, dirhams: 100 },
  { id: 3, name: 'Bon d’achat Aswak', pointsRequired: 150, dirhams: 75 },
  { id: 4, name: 'Bon d’achat Ikea', pointsRequired: 300, dirhams: 150 },
  { id: 5, name: 'Bon d’achat Decathlon', pointsRequired: 250, dirhams: 125 }
];
  productList:any[]=[
  { 
    id: 1,
    name: 'Aliments',
    image: 'produit-0.png',
    services: [
      { id: 101, name: 'Pâtes', pointsRequired: 10, dirhams: 5 },
      { id: 102, name: 'Riz', pointsRequired: 15, dirhams: 8 },
      { id: 103, name: 'Huile', pointsRequired: 20, dirhams: 10 }
    ]
  },
  {
    id: 2,
    name: 'Boissons',
    image: 'produit-1.png',
    services: [
      { id: 201, name: 'Eau minérale', pointsRequired: 5, dirhams: 2 },
      { id: 202, name: 'Jus', pointsRequired: 10, dirhams: 5 },
      { id: 203, name: 'Soda', pointsRequired: 12, dirhams: 6 }
    ]
  },
  {
    id: 3,
    name: 'Produits d’entretien',
    image: 'produit-2.png',
    services: [
      { id: 301, name: 'Savon', pointsRequired: 8, dirhams: 4 },
      { id: 302, name: 'Lessive', pointsRequired: 20, dirhams: 10 }
    ]
  }
];
  serviceList:any[]=[
  { id: 1, name: 'Accès à la piscine', pointsRequired: 50 },
  { id: 2, name: 'Accès au gym', pointsRequired: 100 },
  { id: 3, name: 'Cours de yoga', pointsRequired: 75 },
  { id: 4, name: 'Billet cinéma', pointsRequired: 30 },
  { id: 5, name: 'Billet théâtre', pointsRequired: 40 }
];
  isFetched:boolean = false

  isReceiptModalVisible:boolean = false
  receiptForm!:FormGroup

  isProductModalVisible:boolean = false
  productForm!:FormGroup

  isServiceModalVisible:boolean = false
  serviceForm!:FormGroup

  isEditModalVisible:boolean = false
  editForm!:FormGroup

  isInnerProductModalVisible:boolean = false
  innerProductForm!:FormGroup

  private location = inject(Location)
  private rewardService = inject(RewardService)
  private notificationService = inject(NotificationService)
  private fb = inject(FormBuilder)


  constructor()
  {
    this.receiptForm = this.fb.group({
      name : [null , [Validators.required]],
      description : [null , [Validators.required]],
      quantity : [null , [Validators.required]],
      value : [null , [Validators.required]],
    })

    this.productForm = this.fb.group({
      productCategoryName : [null , [Validators.required]],
      name : [null , [Validators.required]],
      description : [null , [Validators.required]],
      quantity : [null , [Validators.required]],
      value : [null , [Validators.required]],
    })

    this.serviceForm = this.fb.group({
      name : [null , [Validators.required]],
      description : [null , [Validators.required]],
      quantity : [null , [Validators.required]],
      value : [null , [Validators.required]],
    })

    this.editForm = this.fb.group({
      name : [null , [Validators.required]],
      description : [null , [Validators.required]],
      quantity : [null , [Validators.required]],
      value : [null , [Validators.required]],
    })

    this.innerProductForm = this.fb.group({
      name : [null , [Validators.required]],
      description : [null , [Validators.required]],
      quantity : [null , [Validators.required]],
      value : [null , [Validators.required]],
    })
    
  }

  ngOnInit(): void {
    return
    this.getRewards()
  }

  getRewards()
  {
    this.rewardService.getAllRewards().subscribe({
      next: (response) => {
        // this.rewardLists = response.reward
        this.receiptList = response.reward.BON_D_ACHAT.services
        this.productList = response.reward.PRODUCT.categories
        this.serviceList = response.reward.SERVICE_ACCESS.services
        console.log("receipt :",this.receiptList);
        console.log("product :",this.productList);
        console.log("service :",this.serviceList);
        
        this.isFetched = true
      },
      error: (error) => {
        console.log('Error :',error);
      }
    })
  }

  handleCancel()
  {
    this.isReceiptModalVisible = false
    this.isProductModalVisible = false
    this.isServiceModalVisible = false
    this.isEditModalVisible = false
    this.isInnerProductModalVisible = false

  }

  handleNewReceipt()
  {
    const receiptData = {
      name : this.receiptForm.controls['name'].value,
      description : this.receiptForm.controls['description'].value,
      quantity : this.receiptForm.controls['quantity'].value,
      value : this.receiptForm.controls['value'].value,
      rewardTypeId : "5930982f-1873-40e5-b2fd-a29cc04b0cf7",
      productCategoryId : null
    }
    if(this.receiptForm.valid)
    {
      this.rewardService.addProductCategory({createProductCategoryRequest : this.receiptForm.controls['name'].value}).subscribe({
        next : (response) => {
          console.log("Response : ",response);
          this.notificationService.notify(this.notificationService.messages.success, "Bon d'achat ajouté avec success", "Bon d'achat ajouté!")
          receiptData.productCategoryId = response
          this.rewardService.addReward(receiptData).subscribe({
            next : (response) => {
              console.log("Response : " , response);
              this.getRewards()
              this.isReceiptModalVisible = false
            },
            error : (error) => {
              console.log("Error : ",error);
              this.isReceiptModalVisible = false
            }
          })
        },
        error : (error) => {
          console.log("Error : ",error);
          this.notificationService.notify(this.notificationService.messages.error, "Bon d'achat n'été pas ajouté", "Bon d'achat n'a pas été ajouté!")
          this.isReceiptModalVisible = false
        }
      })
    } else {
      Object.values(this.receiptForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
    
  }

  handleNewProduct()
  {
    const receiptData = {
      name : this.productForm.controls['name'].value,
      description : this.productForm.controls['description'].value,
      quantity : this.productForm.controls['quantity'].value,
      value : this.productForm.controls['value'].value,
      rewardTypeId : "b59523cc-8115-4708-8c51-27e6d2fa5421",
      productCategoryId : null
    }
    if(this.productForm.valid)
    {
      this.rewardService.addProductCategory({createProductCategoryRequest : this.productForm.controls['productCategoryName'].value}).subscribe({
        next : (response) => {
          console.log("Response : ",response);
          receiptData.productCategoryId = response
          this.rewardService.addReward(receiptData).subscribe({
            next : (response) => {
              console.log("Response : " , response);
              this.notificationService.notify(this.notificationService.messages.success, "Produit ajouté avec success", "Produit ajouté!")
              this.getRewards()
              this.isProductModalVisible = false
            },
            error : (error) => {
              console.log("Error : ",error);
              this.notificationService.notify(this.notificationService.messages.error, "Produit n'été pas ajouté", "Produit n'a pas été ajouté!")
              this.isProductModalVisible = false
            }
          })
        },
        error : (error) => {
          console.log("Error : ",error);
          this.notificationService.notify(this.notificationService.messages.error, "Produit n'été pas ajouté", "Produit n'a pas été ajouté!")
          this.isProductModalVisible = false
        }
      })
    } else {
      Object.values(this.productForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }


  handleNewService()
  {
    const receiptData = {
      name : this.serviceForm.controls['name'].value,
      description : this.serviceForm.controls['description'].value,
      quantity : this.serviceForm.controls['quantity'].value,
      value : this.serviceForm.controls['value'].value,
      rewardTypeId : "a0c11cd6-1bb1-4374-b520-4273b667bf7e",
      productCategoryId : null
    }
    if(this.serviceForm.valid)
    {
      this.rewardService.addProductCategory({createProductCategoryRequest : this.serviceForm.controls['name'].value}).subscribe({
        next : (response) => {
          console.log("Response : ",response);
          receiptData.productCategoryId = response
          this.rewardService.addReward(receiptData).subscribe({
            next : (response) => {
              console.log("Response : " , response);
              this.notificationService.notify(this.notificationService.messages.success, "Service ajouté avec success", "Service ajouté!")
              this.getRewards()
              this.isServiceModalVisible = false
            },
            error : (error) => {
              console.log("Error : ",error);
              this.notificationService.notify(this.notificationService.messages.error, "Service n'été pas ajouté", "Service n'a pas été ajouté!")
              this.isServiceModalVisible = false
            }
          })
        },
        error : (error) => {
          console.log("Error : ",error);
          this.notificationService.notify(this.notificationService.messages.error, "Service n'été pas ajouté", "Service n'a pas été ajouté!")
          this.isServiceModalVisible = false
        }
      })
    } else {
      Object.values(this.receiptForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }

  handleNewInnerProduct()
  {
    const receiptData = {
      name : this.innerProductForm.controls['name'].value,
      description : this.innerProductForm.controls['description'].value,
      quantity : this.innerProductForm.controls['quantity'].value,
      value : this.innerProductForm.controls['value'].value,
      rewardTypeId : "b59523cc-8115-4708-8c51-27e6d2fa5421",
      productCategoryId : this.selectedProduct.id
    }

    
    if(this.innerProductForm.valid)
    {
      console.log(receiptData);
      this.rewardService.addReward(receiptData).subscribe({
        next : (response) => {
          console.log("Response : ",response);
          // receiptData.productCategoryId = response
          this.notificationService.notify(this.notificationService.messages.success, "Produit ajouté avec success", "Produit ajouté!")
          this.getRewards()
          this.isInnerProductModalVisible = false
        },
        error : (error) => {
          console.log("Error : ",error);
          this.notificationService.notify(this.notificationService.messages.error, "Produit n'été pas ajouté", "Produit n'a pas été ajouté!")
          this.isInnerProductModalVisible = false
        }
      })
    } else {
      Object.values(this.innerProductForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }



  cancel()
  {
    this.location.back()
  }


  addReceipt()
  {
    this.isReceiptModalVisible = true
  }

  addProduct()
  {
    this.isProductModalVisible = true
  }

  addService()
  {
    this.isServiceModalVisible = true
  }

  editedRewardId:any
  editReward(id , name , pointRequired , value)
  {
    this.isEditModalVisible = true
    this.editedRewardId = id
    this.editForm.controls['name'].patchValue(name)
    this.editForm.controls['quantity'].patchValue(pointRequired)
    this.editForm.controls['value'].patchValue(value)

    console.log("id : ",id," name : ",name," pointRequired : ",pointRequired," value : ",value);
  }


  handleEdit()
  {
    const editedRewardData = {
      id : this.editedRewardId,
      name : this.editForm.controls['name'].value,
      description : this.editForm.controls['description'].value,
      quantity : this.editForm.controls['quantity'].value,
      value : this.editForm.controls['value'].value,
    }

    if (this.editForm.valid) {
      this.rewardService.updateReward(editedRewardData).subscribe({
        next : (response) => {
          console.log(response);
          this.notificationService.notify(this.notificationService.messages.success, "Modifié avec success", "Modifié!")
          this.getRewards()
          this.isEditModalVisible = false
        },
        error : (error) => {
          console.log(error);
          this.notificationService.notify(this.notificationService.messages.error, "Modification échouer", "Erreur!")
          this.isEditModalVisible = false
        }
      })
    }
    else{
      Object.values(this.editForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }


  deleteReward(rewardId)
  {
    console.log(rewardId);
    this.rewardService.deleteReward(rewardId).subscribe({
      next : (response) => {
        console.log(response);
        this.notificationService.notify(this.notificationService.messages.success, "Supprimé avec success", "Supprimé!")
        this.getRewards()
      },
      error : (error) => {
        console.log("Error : ",error);
        this.notificationService.notify(this.notificationService.messages.error, "Suppression échouer", "Erreur!")
      }
    })
  }


  selectedProduct:any
  showInnerProductModal(product)
  {
    // console.log(product);
    this.innerProductForm.reset()
    this.selectedProduct = product
    this.isInnerProductModalVisible = true
  }

}
