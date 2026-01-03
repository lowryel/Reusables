import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PatientAlertComponent } from './patient-alert/patient-alert.component';
import { AppComponent } from './app.component';

export const routes: Routes = [
  { path: '', component: AppComponent },
  { path: 'patient-alert', component: PatientAlertComponent },
  { path: '', redirectTo: '/', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
