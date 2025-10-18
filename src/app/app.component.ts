import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EpisodesListComponent } from './episodes-list/episodes-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, EpisodesListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular17';
}
