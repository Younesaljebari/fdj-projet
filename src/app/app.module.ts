import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './Parents/home/home.component';
import { DetailsEquipeComponent } from './Parents/details-equipe/details-equipe.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './material.modules';
import { ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { Resolver } from './ResolverTeam/resolver';

@NgModule({ declarations: [
        AppComponent,
        HomeComponent,
        DetailsEquipeComponent
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        AppRoutingModule,
        BrowserAnimationsModule,
        MaterialModule,
        ReactiveFormsModule], providers: [Resolver, provideHttpClient(withInterceptorsFromDi())] })
export class AppModule { }
