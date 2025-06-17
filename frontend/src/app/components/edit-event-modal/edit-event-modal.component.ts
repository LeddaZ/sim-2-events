import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core'
import { EventSourceService } from '../../services/event-source.service'
import { Event } from '../../entities/event.entity'

@Component({
  selector: 'app-edit-event-modal',
  templateUrl: './edit-event-modal.component.html'
})
export class EditEventModalComponent implements OnInit {
  minDate = Date()
  title!: string
  description!: string
  date!: string

  @Input() event!: Event

  @Output() editEvent = new EventEmitter<[string, string, string, string]>()

  constructor(protected eventSrv: EventSourceService) {}

  ngOnInit() {
    this.title = this.event.title
    this.description = this.event.description
    this.date = this.event.date
  }

  edit() {
    this.editEvent.emit([this.event.id, this.title, this.description, this.date])
  }

  onDateChange(date: string) {
    this.date = date
  }

  reset() {
    this.title = ''
  }
}
