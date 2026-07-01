import { Injectable } from '@angular/core';
import { UpdateService } from './update.service';
import Map from '@arcgis/core/Map';
import MapView from '@arcgis/core/views/MapView';
import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer';
import Graphic from '@arcgis/core/Graphic';
import Point from '@arcgis/core/geometry/Point';
import SimpleMarkerSymbol from '@arcgis/core/symbols/SimpleMarkerSymbol';
import esriConfig from '@arcgis/core/config';
import FeatureSet from "@arcgis/core/rest/support/FeatureSet";
import WebStyleSymbol from "@arcgis/core/symbols/WebStyleSymbol";
import * as geoprocessor from "@arcgis/core/rest/geoprocessor";
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class MapService {
    public view: MapView | null = null;
    public map: any;
    public basemap = "streets-navigation-vector";
    public simpleMarkerSymbol: any;
    public array_geo = [];
    public array_vehicle = [];
    public point_origen = {};

    constructor(private updateService: UpdateService) { }

    async createMap(container: HTMLDivElement) {

        esriConfig.apiKey = environment.esri_api_key;
         
        const depotLocation = {
            type: "point",
            latitude: 3.559031,
            longitude: -76.288072,
        };

        const depotLayer = new GraphicsLayer();
        const routeLayer = new GraphicsLayer();
        const deliveryLayer = new GraphicsLayer();

        this.map = new Map({
            basemap: this.basemap,
            layers: [routeLayer, deliveryLayer, depotLayer],
        });

        this.view = new MapView({
            container,
            map: this.map,
            center: [-76.3, 3.53], // Sets the center point of the view at a specified lon/lat
            zoom: 13,
            constraints: {
                snapToZoom: false
            }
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

        this.view.constraints = {
            snapToZoom: false
        }

        this.view.when(() => {
            getfleetRoutes();
        });

        //async
        let getfleetRoutes = async () => {

            const point_origen = new Point(this.point_origen);
            
            let array_points = [];
            let array_features = [];
            let index = 0;
            this.array_geo.forEach(geo => {
                array_points[index] = new Point({ //Create a point
                    longitude: geo.longitude,
                    latitude: geo.latitude
                });
                array_features.push({
                    attributes: { Name: geo.name, ServiceTime: 10 },
                    geometry: array_points[index]
                });
                index++;
            });

            const orders = new FeatureSet({
                features: array_features
            });

            const depots = new FeatureSet({
                features: [
                    {
                        attributes: { Name: "Bay Cities Kitchens and Appliances" },
                        geometry: point_origen
                    }
                ]
            });

            const routes = new FeatureSet({
                features: this.array_vehicle
            });

            const geoprocessorUrl = "https://logistics.arcgis.com/arcgis/rest/services/World/VehicleRoutingProblemSync/GPServer/EditVehicleRoutingProblem/execute"

            const params = {
                orders,                    // Feature Set
                depots,                    // Feature Set
                routes,                    // Feature Set
                populate_directions: true  // "Generate driving directions for the routes"
            };

            const { results } = await geoprocessor.execute(geoprocessorUrl, params);

            const outStops = results[1].value.features;  // Graphics[]
            const outRoutes = results[2].value.features; // Graphics[]

            const graphicsLayer = new GraphicsLayer();
            graphicsLayer.add(outStops);
            this.map.add(graphicsLayer);

            const graphicsLayer2 = new GraphicsLayer();
            graphicsLayer.add(outRoutes);
            this.map.add(graphicsLayer2);

            showStops(outStops);
            showRoutes(outRoutes);
        }

        let showStops = (stops) => {
            for (let stop of stops) {
                const { SnapY, SnapX, RouteName, Sequence } = stop.attributes;
                stop.set({
                    geometry: {
                        type: "point",
                        latitude: SnapY,
                        longitude: SnapX
                    },
                    symbol: {
                        type: "simple-marker",
                        color: [255, 255, 255],
                        outline: {
                            color: [0, 0, 0],
                            width: 1
                        },
                        size: "18px"
                    },
                    popupTemplate: {
                        title: "{Name}",
                        content: `${RouteName}<br>Stop: ${parseInt(Sequence) - 1}<br>Delivery Items: 1`
                    }
                });
            }

            const labels = stops.map((stop) => stop.clone());
            for (let label of labels) {
                label.set({
                    symbol: {
                        type: "text",
                        text: label.attributes.Sequence - 1,
                        font: { size: 11, weight: "bold" },
                        yoffset: -4,
                        color: [50, 50, 50]
                    },
                    popupTemplate: null
                });
            }
            deliveryLayer.addMany(stops);
            deliveryLayer.addMany(labels);
        }

        let showRoutes = (routes) => {
            for (let route of routes) {
                route.symbol = {
                    type: "simple-line",
                    color:
                        route.attributes.Name === "Route 1"
                            ? [50, 150, 255, 0.75]
                            : [180, 69, 255, 0.75],
                    width: "4px"
                }
            }
            routeLayer.addMany(routes);
        }
    }
}

