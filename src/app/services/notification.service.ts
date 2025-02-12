import { Injectable } from '@angular/core';
import { NzNotificationPlacement, NzNotificationService } from 'ng-zorro-antd/notification';

@Injectable({
  providedIn: 'root'
})
export class NotificationService
{

  constructor(private notification: NzNotificationService) { }

  public messages = {
    error: 'error',
    success: 'success',
    info: 'info',
    warning: 'warning'
  }

  notify(type: string, message: string, title: string): void
  {
    const notificationOptions = {
      nzPauseOnHover: true,
      nzDuration: 5000,
      nzPlacement:'top' as NzNotificationPlacement
    };

    this.notification.create(
      type,
      title,
      message,
      notificationOptions,
    );
  }
}