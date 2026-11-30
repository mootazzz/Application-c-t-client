import { Component, OnInit } from '@angular/core';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [FormsModule, UpperCasePipe, CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home  {
  title: string = '';
  list: Conference[] = [];
  searchTitle: string = '';

  //1ere méthode qui sera exécuté
  constructor(private confService: ConferenceService) {
    //Service
  }

  //2eme méthode qui sera exécuté
  ngOnInit() {
    this.list = this.confService.list;
  }
}
