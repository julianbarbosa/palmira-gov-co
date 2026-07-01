import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MapService } from 'src/app/core/services/map-fleet-routing.service';
import { loadCss } from 'esri-loader';

@Component({
    selector: 'app-ruta-paquete',
    templateUrl: './ruta-paquete.component.html',
    styleUrls: ['./ruta-paquete.component.scss']
})
export class RutaPaqueteComponent implements OnInit {

    @ViewChild('esriMap', { static: true }) private mapViewEl!: ElementRef;
    
    constructor(private mapService: MapService) {
        loadCss();
        this.mapService.basemap = 'arcgis-topographic';
        this.mapService.point_origen = {name:"Alcaldía de Palmira", longitude: -76.288072, latitude: 3.559031};
        this.mapService.array_geo = [
            {name: "Nombre1", longitude: -76.29696399566382, latitude: 3.5398007229988244},
            {name: "Nombre2", longitude: -76.3023387895718,  latitude: 3.5385756034681632},
            {name: "Nombre3", longitude: -76.29184969078307, latitude: 3.5372304107422865,},
            {name: "Nombre4", longitude: -76.2932643858476,  latitude: 3.5365183480667306},
            {name: "Nombre5", longitude: -76.30132942649041, latitude: 3.535381490192865,}
        ];
        this.mapService.array_vehicle = [
            {
                attributes: {
                    Name: "Route 1",
                    Description: "vehicle 1",
                    StartDepotName: "Bay Cities Kitchens and Appliances",
                    EndDepotName: "Bay Cities Kitchens and Appliances",
                    Capacities: "4",
                    MaxOrderCount: 4,
                    MaxTotalTime: 60
                }
            }
        ];
     }

    ngOnInit(): void {        
        const container = this.mapViewEl.nativeElement;        
        this.mapService.createMap(container);
    }

}
