/*
* File: app.ts
* Author: Traxler Koppány
* Copyright: 2025, Traxler Koppány
* Group: Szoft II-N
* Date: 2026-01-05
* Github: https://github.com/qtya69/
* Licenc: MIT
*/
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('patientsweb');
}
