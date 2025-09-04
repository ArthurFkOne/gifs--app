import { GifsService } from './../../services/gifs.services';
import {  Component, inject, signal } from '@angular/core';
import { GifListComponent } from "../../components/gif-list/gif-list.component";
import { Gif } from '../../interfaces/gif.interface';


@Component({
  selector: 'app-search-pages',
  imports: [GifListComponent],
  templateUrl: './search-pages.component.html',
})
export default class SearchPagesComponent {

  gifsService = inject(GifsService);
  gifs = signal<Gif[]>([]);

  onSearch(query: string){
    this.gifsService.searchGifs(query).subscribe(resp =>{
      this.gifs.set(resp);
    })
  }

}
