import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import { GiphyResponse } from '../interfaces/giphy.interface';
import { Gif } from '../interfaces/gif.interface';
import { GifMapper } from '../mapper/gif.mapper';
import { map, tap } from 'rxjs';

const GIF_KEY = 'gifs';

const loadFromLocalStorage = () =>{
  const gifFromLocalStorage = localStorage.getItem(GIF_KEY) ?? '{}';
  const gifs = JSON.parse(gifFromLocalStorage);

  return gifs;


}

  @Injectable({providedIn: 'root'})
  export class GifsService {

    private http = inject(HttpClient);
    trendingGifs= signal<Gif[]>([]);
    trendingGifsLoanding = signal(true);

    searchHistory= signal<Record<string,Gif[]>>(loadFromLocalStorage());
    searchHistoryKeys = computed(() =>Object.keys(this.searchHistory()))

    constructor(){
      this.loadTrendingGifs();
    }

    saveToLocalStorage = effect(
      ()=>{
        const historystring = JSON.stringify(this.searchHistory());
        localStorage.setItem(GIF_KEY, historystring);
      }
    )


    loadTrendingGifs() {
      this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`,{
        params: {
          api_key: environment.giphyApiKey,
          limit: 20,
    }}).subscribe((resp) => {
      const gifs = GifMapper.mpGiphyItemsToGiArray(resp.data);
      this.trendingGifs.set(gifs);
      this.trendingGifsLoanding.set(false);
      console.log(gifs);
    })
    }

    searchGifs(query: string){

      return this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/search`,{
        params: {
          api_key: environment.giphyApiKey,
          limit: 20,
          q: query

    }}).pipe(
      map(({data}) => data ),
      map(items => GifMapper.mpGiphyItemsToGiArray(items)),

      tap(items => {
        this.searchHistory.update(history=>({
          ...history,
          [query.toLowerCase()]: items,
        }))
      })

    );
  }

    getHistoryGifs(query: string): Gif[]{
        return this.searchHistory()[query] ?? [];
      }





    /*.subscribe((resp) => {
      const gifs = GifMapper.mpGiphyItemsToGiArray(resp.  data);
      console.log('search: ', gifs);
    })*/


    }

