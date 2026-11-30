import { Component, signal } from '@angular/core';
import { Header } from './sharedComponent/header/header';
import { Footer } from './sharedComponent/footer/footer';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Footer, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngularProject');
}
