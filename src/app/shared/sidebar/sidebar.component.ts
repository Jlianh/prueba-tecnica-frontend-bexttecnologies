import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface MenuItem {
  label: string;
  expanded: boolean;
  subitems: { label: string; route: string }[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  menuItems: MenuItem[] = [
    {
      label: 'Países',
      expanded: false,
      subitems: [
        { label: 'Consultar', route: '/countries/list' },
        { label: 'Crear', route: '/countries/create' }
      ]
    },
    {
      label: 'Departamentos',
      expanded: false,
      subitems: [
        { label: 'Consultar', route: '/departments/list' },
        { label: 'Crear', route: '/departments/create' }
      ]
    },
    {
      label: 'Ciudades',
      expanded: false,
      subitems: [
        { label: 'Consultar', route: '/cities/list' },
        { label: 'Crear', route: '/cities/create' }
      ]
    }
  ];

  toggleMenu(item: MenuItem): void {
    item.expanded = !item.expanded;
  }
}
