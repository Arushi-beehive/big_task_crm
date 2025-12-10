import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  bookmarkOutline,
  briefcaseOutline,
  businessOutline,
  callOutline,
  cardOutline,
  cashOutline,
  closeOutline,
  cloudUploadOutline,
  discOutline,
  documentTextOutline,
  funnelOutline,
  globeOutline,
  gridOutline,
  helpCircleOutline,
  listOutline,
  locationOutline,
  logInOutline,
  logOutOutline,
  mailOutline,
  micOutline,
  navigateCircleOutline,
  notificationsOutline,
  personOutline,
  pieChartOutline,
  pricetagsOutline,
} from 'ionicons/icons';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor() {
    this.addAllIcons();
  }
  addAllIcons() {
    addIcons({
      briefcaseOutline,
      documentTextOutline,
      pieChartOutline,
      cardOutline,
      globeOutline,
      closeOutline,
      businessOutline,
      personOutline,
      callOutline,
      mailOutline,
      locationOutline,
      funnelOutline,
      notificationsOutline,
      logOutOutline,
      discOutline,
      helpCircleOutline,
      gridOutline,
      cashOutline,
      navigateCircleOutline,
      listOutline,
      pricetagsOutline,
      bookmarkOutline,
      micOutline,
      cloudUploadOutline,
      logInOutline
    });
  }
}
