/*
* File: home.component.ts
* Author: Traxler Koppány
* Copyright: 2025, Traxler Koppány
* Group: Szoft II-N
* Date: 2026-01-05
* Github: https://github.com/qtya69/
* Licenc: MIT
*/
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {}