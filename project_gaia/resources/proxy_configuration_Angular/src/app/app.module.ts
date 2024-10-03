import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { AppService } from './app.service';
import { MainComponent } from './main/app.main.component';
import { LoginComponent } from './login/login.component';

import { FormComponent } from './form/form.component';
import { FormAreaLabelComponent } from './form/form-area-label.component';
import { FormAreaComponent } from './form/form-area.component';
import { FormRadioComponent } from './form/forms-elements/form-radio.component';
import { FormSelectComponent } from './form/forms-elements/form-select.component';
import { FormCheckComponent } from './form/forms-elements/form-check.component';
import { FormInputComponent } from './form/forms-elements/form-input.component';
import { MeunovoComponent } from './meunovo/meunovo.component';

@NgModule({
  declarations: [
    AppComponent,
    MainComponent,
    LoginComponent,
    FormComponent,
    FormAreaLabelComponent,
    FormAreaComponent,
    FormRadioComponent,
    FormSelectComponent,
    FormCheckComponent,
    FormInputComponent,
    MeunovoComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule,
    HttpClientModule,
  ],
  providers: [
    AppService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
