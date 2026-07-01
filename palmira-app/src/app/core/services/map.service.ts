import { Injectable } from '@angular/core';
import { UpdateService } from './update.service';

import Map from '@arcgis/core/Map';
import MapView from '@arcgis/core/views/MapView';
import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer';
import Graphic from '@arcgis/core/Graphic';
import Point from '@arcgis/core/geometry/Point';
import SimpleMarkerSymbol from '@arcgis/core/symbols/SimpleMarkerSymbol';
import esriConfig from '@arcgis/core/config';
import RouteParameters from "@arcgis/core/rest/support/RouteParameters";
import FeatureSet from "@arcgis/core/rest/support/FeatureSet";
import * as route from "@arcgis/core/rest/route";
import Color from "@arcgis/core/Color";
import SimpleLineSymbol from "@arcgis/core/symbols/SimpleLineSymbol";
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class MapService {
    
    public view: MapView | null = null;
    public map: any;
    public basemap = "streets-navigation-vector";
    
    public enableCoordinatesEvent = false;
    public enableRoutesEvent = false;
    public enableBestRoute = false;
    public simpleMarkerSymbol: any;
    public latitud: number;
    public longitud: number;

    constructor(private updateService: UpdateService) { }    

    public clear() {
        this.map.removeAll();
    }
    
    async createMap(container: HTMLDivElement) {

        esriConfig.apiKey = environment.esri_api_key;
         
        this.map = new Map({
            basemap: this.basemap
        });

        this.view = new MapView({
            container,
            map: this.map,
            center: [-76.3, 3.53], // Sets the center point of the view at a specified lon/lat
            zoom: 13
        });

        this.view.popup.autoOpenEnabled = false;
        const routeUrl = "https://route-api.arcgis.com/arcgis/rest/services/World/Route/NAServer/Route_World";
      
        this.simpleMarkerSymbol = new SimpleMarkerSymbol({
            color: [226, 119, 40],  // Orange
            outline: {
                color: [255, 255, 255], // White
                width: 1
            }
        });
                           
        
        //Habiltar crear rutas con puntos
        if (this.enableRoutesEvent) {
            this.view.on("click", (event) =>{
                
                let addGraphic = (type, point) => {                      
                    const graphic = new Graphic({
                        symbol: this.simpleMarkerSymbol,
                        geometry: point
                    });
                    this.view.graphics.add(graphic);
                    const graphicsLayer = new GraphicsLayer();
                    graphicsLayer.add(graphic);
                    this.map.add(graphicsLayer);
                }
                
                if (this.map.length === 0) {
                    addGraphic("origin", event.mapPoint);
                } else if (this.map.length === 1) {
                    addGraphic("destination", event.mapPoint);
            
                } else {
                    this.map.removeAll();
                    addGraphic("origin",event.mapPoint);
                }
                
                let getRoute = () => {
                    const routeParams = new RouteParameters({
                      stops: new FeatureSet({
                        features: this.view.graphics.toArray()
                      }),
              
                    });
                    return routeParams;
                }
                
        
                route.solve(routeUrl, getRoute()).then((data) => {
                    
                    data.routeResults.forEach((result)=> {
                        const routeSymbol = new SimpleLineSymbol({
                            color: new Color('red'),
                            width: "3px" 
                        });
                        const routeResult = result.route;
                        routeResult.symbol = routeSymbol;
                        const graphicsLayer = new GraphicsLayer();
                        graphicsLayer.add(routeResult);
                        this.map.add(graphicsLayer);
                    });
                })
            });
        }
            
        
        if (this.enableCoordinatesEvent) {
            this.view.on("click", (event) => {
                this.map.removeAll();
                this.view.graphics.removeAll();
                this.updateService.sendUpdate({ lat: event.mapPoint.latitude, lon: event.mapPoint.longitude });
                
                const point = new Point({ //Create a point
                    longitude: event.mapPoint.longitude,
                    latitude: event.mapPoint.latitude
                });
              
                const pointGraphic = new Graphic({
                    geometry: point,
                    symbol: this.simpleMarkerSymbol
                });

                const graphicsLayer = new GraphicsLayer();
                graphicsLayer.add(pointGraphic);
                this.map.add(graphicsLayer);
            });
        }
    }
    
    public addLocation(latitud, longitud) {
        this.view.graphics.removeAll();
        this.map.removeAll();
        var point = new Point({
            latitude: latitud,
            longitude: longitud
        });
        var pointGraphics = new Graphic({
            geometry: point,
            symbol: this.simpleMarkerSymbol
        });
        this.view.graphics.add(pointGraphics);
        this.map.add(pointGraphics);
    }
}

