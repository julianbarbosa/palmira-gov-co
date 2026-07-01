import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.css']
})
export class CarouselComponent implements OnInit {
  @Input() array_images: any = ['assets/planeacion/img/banner-1.webp',
                                'assets/planeacion/img/banner-2.webp',
                                'assets/planeacion/img/banner-3.webp'];

  constructor() { }

  ngOnInit(): void {
  }

}


