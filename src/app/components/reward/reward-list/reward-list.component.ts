import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-reward-list',
  templateUrl: './reward-list.component.html',
  styleUrl: './reward-list.component.css'
})
export class RewardListComponent {

  private location = inject(Location)
  rewardLists:any[] = []

  cancel()
  {
    this.location.back()
  }

}
