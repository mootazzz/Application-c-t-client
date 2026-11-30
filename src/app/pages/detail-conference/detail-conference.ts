import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConferenceService } from '../../services/conference-service';
import { Conference } from '../../models/conference';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-detail-conference',
  imports: [DatePipe],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference {
  conference?: Conference;

  //URL : id
  constructor(
    private conferenceService: ConferenceService,
    private currentRoute: ActivatedRoute,
  ) {}

  ngOnInit() {
    const id = Number(this.currentRoute.snapshot.params['id']);
    console.log(id);

    //search conference by ID
    this.conference = this.conferenceService.list.find((c) => c.id === id);
    console.log(this.conference);
  }
}
