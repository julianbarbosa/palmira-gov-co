import { Component, Input, OnInit } from '@angular/core';
import { ChartDataSets, ChartOptions, ChartType } from 'chart.js';
import { data } from 'jquery';
import { Label, SingleDataSet } from 'ng2-charts';
import { IndicadorService } from 'src/app/core/services/indicador.service';

@Component({
  selector: 'app-box-indicador',
  templateUrl: './box-indicador.component.html',
  styleUrls: ['./box-indicador.component.scss']
})
export class BoxIndicadorComponent implements OnInit {

  @Input() id: BigInteger;
  indicador: any = {nombre: '',definicion_concepto:''};
  active = 1;
  dataLoaded = false;
  arrayTableLabel = [
   
  ];


//inicio barChart
public barChartOptions: ChartOptions = {
  responsive: true,
};
public barChartLabels: Label[] = [
 
];
// colors gráfico de líneas
public chartColors = [
  {  
    borderColor: '#00a26f',   
    fill: false
  },  
  {
    borderColor: '#FAA434',
    fill: false
  }, 
  {
    borderColor: '#52A1D8',
    fill: false
  },
  {
    borderColor: '#737876',
    fill: false
  },
  {
    borderColor: '#46BC98',
    fill: false
  },
  {
    borderColor: '#FFB75A',
    fill: false
  },
  {
    borderColor: '#78B8E6',
    fill: false
  },
  {
    borderColor: '#A1E9D3',
    fill: false
  },
  {
    borderColor: '#0F70B5',
    fill: false
  },
  {
    borderColor: '#BDBFBE',
    fill: false
  },
  {  
    borderColor: '#0062ff',   
    fill: false
  },
  {
    borderColor: '#AE6301',
    fill: false
  }, 
  {
    borderColor: '#39413E',
    fill: false
  },
  {
    borderColor: '#006446',
    fill: false
  },
  {
    borderColor: '#FFB75A',
    fill: false
  },
  {
    borderColor: '#AAD5F3',
    fill: false
  },
  {
    borderColor: '#DBD9D6',
    fill: false
  },
  {
    borderColor: '#F05A7A',
    fill: false
  },
  {
    borderColor: '#E0830A',
    fill: false
  },
  {
    borderColor: '#564B4E',
    fill: false
  },
]

public barChartType: ChartType = 'bar';
public barChartLegend = true;
public barChartPlugins = [];
public barChartData: ChartDataSets[] = [];
public pieChartOptions: ChartOptions = { responsive: true };
public pieChartLabels: Label[] = ['Download Sales', 'In-Store Sales', 'Mail Sales'];
public pieChartData: SingleDataSet = [300, 500, 100];
public pieChartType: ChartType = 'pie';
public pieChartLegend = true;
public pieChartPlugins = [];
public opcionesFiltro = [];
public seleccionFiltro = null;
//fin barchar


  constructor(public indicadorService: IndicadorService) { }

  ngOnInit(): void {
    this.indicadorService.consultarIndicador(this.id).subscribe(data=>{
      this.indicador = data;
      this.active = this.indicador.tipo_grafico !=='sin-grafico'?1:2;
      this.opcionesFiltro = this.obtenerFiltro('fecha');
      this.obtenerDataTable();
      if(this.indicador.tipo_grafico.codigo=='grafico-barras') {
        this.barChartType = 'bar';
        this.obtenerLabel('fecha');
        this.obtenerDataBar();
      } else if(this.indicador.tipo_grafico.codigo=='grafico-torta') {
        this.barChartType = 'pie';
        this.obtenerLabel('variable1');
        this.obtenerDataPie();
       
      } else if(this.indicador.tipo_grafico.codigo=='grafico-lineas') {
        this.barChartType = 'line';
        this.obtenerLabel('fecha');
        this.obtenerDataBar();
      }
      
      
      this.obtenerTableLabel()
      this.dataLoaded =true;
    });
   
  }

  obtenerTableLabel() {
    var dataFilter = [];
    var item = [];
    this.indicador.data.forEach((item1, key1) => {
      if(key1==0 && this.seleccionFiltro==null) {
        this.seleccionFiltro = item1.fecha; 
      }
      if(item1.fecha==this.seleccionFiltro) {
        dataFilter.push(item1);
        item[item1.variable1] = item1.valor;
       
      }
    });
    // this.indicador.dataFilter = [item];
    
    if(item.length>5) {
      console.log("if>5");
      this.arrayTableLabel = [];
      this.indicador.variables.forEach(item => {
        this.arrayTableLabel.push({ name: "variable"+(item.orden+1), title: item.nombre, width: "20%" });
      });
      this.arrayTableLabel.push({ name: "valor", title: "Valor", width: "20%" });
    } else {
      //Obtiene las variable2, variable3, variable4, variablen
      this.indicador.variables.forEach(item => {
        if(item.orden>0){
          this.arrayTableLabel.push({ name: "variable"+(item.orden+1), title: item.nombre, width: "20%" });
        }
      });
      //Convierte las opciones de variable1 en variables
      this.indicador.data.forEach(element => {
        this.arrayTableLabel[element.variable1] = {name: element.variable1, title: element.variable1, width: "20%" };
      });

      this.arrayTableLabel= Object.values(this.arrayTableLabel); 
      console.log("else",this.arrayTableLabel);
    }

  }
  // obtenerTableLabel() {
  //   this.arrayTableLabel = [];
  //   console.log("dataFilter",this.indicador.dataFilter[0]);
  //   if(this.indicador.dataFilter.length>5) {
  //     this.indicador.variables.forEach(item => {
  //       this.arrayTableLabel.push({ name: "variable"+(item.orden+1), title: item.nombre, width: "20%" });
  //     });
  //     this.arrayTableLabel.push({ name: "valor", title: "Valor", width: "20%" });
  //     console.log(">5"+this.arrayTableLabel);
  //   } else {
  //     this.indicador.data.forEach(element => {
  //       this.arrayTableLabel[element.variable1] = {name: element.variable1, title: element.variable1, width: "20%" };
  //     });
  //     this.arrayTableLabel= Object.values(this.arrayTableLabel); 
  //     console.log("else"+this.arrayTableLabel);
  //   }
  // }

  obtenerLabel(filter) {
    this.indicador.data.forEach(item => {
      if(this.barChartLabels.find(element => element == item[filter]) ==undefined) {
        this.barChartLabels.push(item[filter]);
      }
    });
  }
  

  obtenerDataBar() {
    this.indicador.data.forEach((item1, key1) => {
      this.barChartData[item1.variable1] = this.barChartData[item1.variable1]==undefined?{'label':item1.variable1,'data':[]}:this.barChartData[item1.variable1];
      this.barChartLabels.forEach((filter, key) => {
        if(filter == item1.fecha) {
          this.barChartData[item1.variable1].data[key] = item1.valor;
        }
      });
    });
    this.barChartData = Object.values(this.barChartData);
  }

  obtenerDataPie() {
    var data = [];
    this.indicador.data.forEach((item1, key1) => {
      if(key1==0 && this.seleccionFiltro==null) {
        this.seleccionFiltro = item1.fecha; 
      }
      if(item1.fecha==this.seleccionFiltro) {
        data.push(item1.valor);
      }
    });
    this.barChartData = Object.values(data);
  }

  obtenerDataTable() {
    
    var dataFilter = [];
    var dataItem = [];
    var item = [];
    this.indicador.data.forEach((item1, key1) => {
      console.log('item',item);
      if(key1==0 && this.seleccionFiltro==null) {
        this.seleccionFiltro = item1.fecha; 
      }
      if(item1.fecha==this.seleccionFiltro) {
        dataFilter.push(item1);
        if(dataItem[item1.variable2]==undefined) {
          dataItem[item1.variable2] = [];
        }
        dataItem[item1.variable2][item1.variable1] = item1.valor;
      }
    });
    if(item.length>5) {
      this.indicador.dataFilter = dataFilter;
      console.error("entro a if>5");
      console.error(this.indicador.dataFilter);
    } else {
      dataItem = this.aplanarArray(Object.entries(dataItem));
      this.indicador.dataFilter = dataItem;
     //this.indicador.dataFilter = [{"variable2": "Una gripa", "Masculino": '98.0000', "Femenino": '89.0000', "no definido": '24.0000'}];
     
     
      console.error("entro a else");
    }
    console.log(this.indicador.dataFilter);
  }

  aplanarArray(array) {

    console.error(array);
    let arrayResult = [];
    array.forEach(item => {
      item[1]['variable2'] =item[0];
      arrayResult.push(item[1]);
    });
    console.log(arrayResult);
    return arrayResult;
  }

  obtenerDataTableUno() {
    
    var dataFilter = [];
    var item = [];
    this.indicador.data.forEach((item1, key1) => {
      if(key1==0 && this.seleccionFiltro==null) {
        this.seleccionFiltro = item1.fecha; 
      }
      if(item1.fecha==this.seleccionFiltro) {
        dataFilter.push(item1);
        item[item1.variable1] = item1.valor;
        item['variable2'] = item1.variable2;
      }
    });
    if(item.length>5) {
      this.indicador.dataFilter = dataFilter;
      console.error("entro a if>5");
      console.error(this.indicador.dataFilter);
    } else {
      this.indicador.dataFilter = [item];
     //this.indicador.dataFilter = [{"variable2": "Una gripa", "Masculino": '98.0000', "Femenino": '89.0000', "no definido": '24.0000'}];
     
     
      console.error("entro a else");
    }
    console.log(this.indicador.dataFilter);
  }

  obtenerFiltro(filtro) {
   let arrayOpciones=[];
    this.indicador.data.forEach(item => {
      arrayOpciones[item[filtro]+""] = item[filtro];
    
    });
    return Object.values(arrayOpciones);
}



}
