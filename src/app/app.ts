import { Component } from '@angular/core';
import { StoryChatComponent } from './story-chat/story-chat.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StoryChatComponent],
  template: '<app-story-chat />',
  styleUrls: ['./app.scss']
})
export class AppComponent {}