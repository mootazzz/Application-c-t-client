import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-list-conf',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css'
})
export class ListConf {

  searchTerm: string = '';

  conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular & Modern Web Summit 2026',
      description: 'Angular 21, SSR, architectures modulaires et performances front-end.',
      date: '2026-03-25',
      nbrMax: 100,
      nbrReservation: 65,
      picture: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400'
    },
    {
      id: 2,
      title: 'Mobile App Summit (Flutter & React Native)',
      description: 'Développement mobile multiplateforme et design UI/UX.',
      date: '2026-07-08',
      nbrMax: 100,
      nbrReservation: 100,
      picture: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400'
    },
    {
      id: 3,
      title: 'Data Science & Big Data Summit',
      description: 'Données massives, pipelines temps réel et visualisation.',
      date: '2026-08-14',
      nbrMax: 120,
      nbrReservation: 98,
      picture: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400'
    }
  ];

  // Conférences filtrées par la recherche
  get filteredConferences(): Conference[] {
    return this.conferences.filter(c =>
      c.title.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  // Réserver une place
  reserve(c: Conference): void {
    if (c.nbrReservation < c.nbrMax) {
      c.nbrReservation++;
    }
  }
}
