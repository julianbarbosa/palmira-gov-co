import { Component, OnInit } from '@angular/core';
import { IndicadorService } from 'src/app/core/services/indicador.service';

// import { ChartDataset } from 'chart.js';
import { ChartDataSets, ChartOptions, ChartType } from 'chart.js';
import { Color, Label, SingleDataSet } from 'ng2-charts';
import { DominioService } from 'src/app/core/services/dominio.service';


@Component({
  selector: 'app-datos',
  templateUrl: './datos.component.html',
  styleUrls: ['./datos.component.scss']
})

export class DatosComponent implements OnInit {
  
  arrayIndicadores = Array;
  filterDatos: string = '';
  NgbdNavBasic: any 
  active = 1;
  sectorSeleccionado: any = {codigo: null};
  arrayMainIndicadores: any;
  arrayMainDependencias: any;
  array_images: any = ['assets/planeacion/img/13-12-22-banner-datos.webp'];

  constructor(private indicadorService: IndicadorService, private dominioService: DominioService) { }

  counter = Array;
  
  numberReturn(length){
    return new Array(length);
  }
  
  ngOnInit(): void {
    this.indicadorService.consultarIndicadorPorSector().subscribe(data => {
      this.arrayMainDependencias = data;
    });
    this.dominioService.getByCodigo('indicadores-priorizados').subscribe(data => {
      this.arrayMainIndicadores = JSON.parse(data.valor);
    })
  }

  seleccionarSector(sector) {
    this.sectorSeleccionado = sector;
    this.arrayMainIndicadores = sector.indicadores;
  }

//   //inicio linechart
//   public lineChartData: ChartDataSets[] = [
//     { data: [65, 59, 80, 81, 56, 55, 40], label: 'Series A'},   

//   ];
//   public lineChartLabels: Label[] = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];
//   public lineChartOptions: ChartOptions = { 
//     responsive: true,  
//   };
//   public lineChartColors: Color[] = [
//     {
//       borderColor: 'black',
//       backgroundColor: 'rgba(255,0,0,0.3)',     
      
//     },
//   ];
//   public lineChartLegend = true;
//   public lineChartType: ChartType = 'line';
//   public lineChartPlugins = [];
  
//   //fin linechart

//   //inicio piechart
//   public pieChartOptions: ChartOptions = {
//     responsive: true,
//   };
//   public pieChartLabels: Label[] = ['Download Sales', 'In-Store Sales', 'Mail Sales'];
//   public pieChartData: SingleDataSet = [300, 500, 100];
//   public pieChartType: ChartType = 'pie';
//   public pieChartLegend = true;
//   public pieChartPlugins = [];
//   //fin piechart

// //inicio barChart
//   public barChartOptions: ChartOptions = {
//     responsive: true,
//   };
//   public barChartLabels: Label[] = ['2006', '2007', '2008', '2009', '2010', '2011', '2012'];
//   public barChartType: ChartType = 'bar';
//   public barChartLegend = true;
//   public barChartPlugins = [];

//   public barChartData: ChartDataSets[] = [
//     { data: [65, 59, 80, 81, 56, 55, 40], label: 'Series A' },
//     { data: [28, 48, 40, 19, 86, 27, 90], label: 'Series B' }
//   ];
  //fin barchar

  
}

// var observer = new IntersectionObserver(function(entries) {
// 	// no intersection with screen
// 	if(entries[0].intersectionRatio === 0)
// 		document.querySelector("#nav-container").classList.add("navbar-sticky");
// 	// fully intersects with screen
// 	else if(entries[0].intersectionRatio === 1)
// 		document.querySelector("#nav-container").classList.remove("navbar-sticky");
// }, { threshold: [0,1] });

// observer.observe(document.querySelector("#nav-container-top"));

