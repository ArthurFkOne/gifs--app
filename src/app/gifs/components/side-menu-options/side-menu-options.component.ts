import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { GifsService } from '../../services/gifs.services';


interface MenuOption{
  label: string;
  subLabel: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'gifs-side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu-options.component.html',
})
export class SideMenuOptionsComponent {

  gifServices = inject(GifsService);

  menuOptions : MenuOption[] =[
    {
      label:'Trending',
      subLabel:'Gifs Populares',
      icon:'fa-solid fa-chart-line',
      route: '/dashboard/trending'
    },
    {
      label:'Buscador',
      subLabel:'Buscar gifs',
      icon:'fa-solid fa-magnifying-glass',
      route: '/dashboard/search'
    }
  ]

}
