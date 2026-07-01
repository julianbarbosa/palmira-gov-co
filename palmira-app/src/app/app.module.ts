//modules
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgbModule} from '@ng-bootstrap/ng-bootstrap';
import { ChartsModule } from 'ng2-charts';
import { AngularEditorModule } from '@kolkov/angular-editor';

//shared-components
import { CarouselComponent } from './shared/components/carousel/carousel.component';
import { FormTitleComponent } from './shared/components/form-title/form-title.component';
import { BoxIndicadorComponent } from './shared/components/box-indicador/box-indicador.component';
import { BoxDependenciaComponent } from './shared/components/box-dependencia/box-dependencia.component';
import { LoadingComponent } from './shared/components/loading/loading.component';
import { InputComponent } from './shared/components/input/input.component';
import { SelectComponent } from './shared/components/select/select.component';
import { TextAreaComponent } from './shared/components/text-area/text-area.component';
import { InputFileComponent } from './shared/components/input-file/input-file.component';
import { InputRichComponent } from './shared/components/input-rich/input-rich.component'

//pipes
import { FilterPipe } from './shared/pipes/filter.pipe';
import { FilterLengthPipe } from './shared/pipes/filter-length.pipe';
import { FloorPipe } from './shared/pipes/floor.pipe';
import { CeilPipe } from './shared/pipes/ceil.pipe';
import { DatePipe } from '@angular/common';

//core-components
import { HeaderComponent } from './core/header/header.component';
import { HeaderSmComponent } from './core/header-sm/header-sm.component';
import { MenuComponent } from './core/menu/menu.component';
import { FooterComponent } from './core/footer/footer.component';

//common-components
import { HomeComponent } from './modules/ciudadano/common/home/home.component';
import { RegistroComponent } from './modules/ciudadano/common/registro/registro.component';
import { IniciarSesionComponent } from './modules/ciudadano/common/iniciar-sesion/iniciar-sesion.component';
import { DetalleProcesoComponent } from './modules/ciudadano/common/detalle-proceso/detalle-proceso.component';

//planeacion-components
import { ContainerFuncionarioComponent } from './modules/funcionario/common/container-funcionario/container-funcionario.component';
import { CrearComponent } from './modules/funcionario/planeacion/tramite/crear/crear.component';
import { ContainerCiudadanoComponent } from './modules/ciudadano/common/container-ciudadano/container-ciudadano.component';
import { CertificadoEstratificacionComponent } from './modules/ciudadano/planeacion/certificado-estratificacion/certificado-estratificacion.component';
import { DatosComponent } from './modules/ciudadano/planeacion/datos/datos.component';
import { AsignacionEstratificacionComponent } from './modules/ciudadano/planeacion/asignacion-estratificacion/asignacion-estratificacion.component';
import { AsignacionEstratificacionListaProcesosComponent } from './modules/ciudadano/planeacion/asignacion-estratificacion-lista-procesos/asignacion-estratificacion-lista-procesos.component';
import { RevisionEstratificacionComponent } from './modules/ciudadano/planeacion/revision-estratificacion/revision-estratificacion.component';
import { EmpaquetarComponent } from './modules/funcionario/planeacion/sisben/empaquetar/empaquetar.component';
import { CrearSisbenComponent } from './modules/funcionario/planeacion/sisben/crear-sisben/crear-sisben.component';
import { ListarTareasComponent } from './modules/funcionario/common/listar-tareas/listar-tareas.component';
import { RegistroVisitaComponent } from './modules/funcionario/planeacion/sisben/registro-visita/registro-visita.component';
import { GestionVisitaComponent } from './modules/funcionario/planeacion/solicitud-asignacion/gestion-visita/gestion-visita.component';
import { RutaPaqueteComponent } from './modules/funcionario/planeacion/sisben/ruta-paquete/ruta-paquete.component';
import { IndicadorCrearComponent } from './modules/funcionario/planeacion/indicador/indicador-crear/indicador-crear.component';

//interceptors
import { AlertErrorInterceptor } from './core/interceptors/alert.error.intercerptor';
import { LoadingInterceptor } from './core/interceptors/loading.intercerptor';
import { AuthInterceptor } from './core/interceptors/auth.intercerptor';


import { ListarComponent } from './modules/funcionario/planeacion/tramite/listar/listar.component';
import { TableComponent } from './shared/components/table/table.component';
import { InputAutocompleteComponent } from './shared/components/input-autocomplete/input-autocomplete.component';
import { InputAutocompleteBarrioComponent } from './shared/components/input-autocomplete-barrio/input-autocomplete-barrio.component';
import { ListarIndicadorComponent } from './modules/funcionario/planeacion/indicador/listar-indicador/listar-indicador.component';
import { AlmacenarDatosIndicadorComponent } from './modules/funcionario/planeacion/indicador/almacenar-datos-indicador/almacenar-datos-indicador.component';
import { FormularioComponent } from './modules/funcionario/planeacion/tramite/formulario/formulario.component';
import { VisualizarFormularioComponent } from './modules/funcionario/planeacion/tramite/visualizar-formulario/visualizar-formulario.component';
import { FormsComponent } from './shared/components/forms/forms.component';
import { InputAutocompleteNpnComponent } from './shared/components/input-autocomplete-npn/input-autocomplete-npn.component';
import { ConsultaUsoSueloComponent } from './modules/ciudadano/planeacion/consulta-uso-suelo/consulta-uso-suelo.component';
import { ImageButtonComponent } from './shared/components/image-button/image-button.component';
import { TableAsyncComponent } from './shared/components/table-async/table-async.component';
import { ConsultaNomenclaturaComponent } from './modules/ciudadano/planeacion/consulta-nomenclatura/consulta-nomenclatura.component';
import { InputAutocompleteNpn2Component } from './shared/components/input-autocomplete-npn2/input-autocomplete-npn2.component';
import { AsignacionNomenclaturaComponent } from './modules/ciudadano/planeacion/asignacion-nomenclatura/asignacion-nomenclatura.component';
import { VisitarComponent } from './modules/funcionario/planeacion/estratificacion/visitar/visitar.component';
import { GestionarComponent } from './modules/funcionario/planeacion/estratificacion/gestionar/gestionar.component';
import { FirmarComponent } from './modules/funcionario/planeacion/estratificacion/firmar/firmar.component';
import { EstratificacionAsignacionComponent } from './modules/ciudadano/planeacion/estratificacion-asignacion/estratificacion-asignacion.component';
import { FormInformacionPersonaComponent } from './shared/components/form-informacion-persona/form-informacion-persona.component';
import { DocumentacionComponent } from './shared/components/estratificacion/documentacion/documentacion.component';
import { EstratificacionRevisionComponent } from './modules/ciudadano/planeacion/estratificacion-revision/estratificacion-revision.component';
import { VerDocumentacionComponent } from './shared/components/estratificacion/ver-documentacion/ver-documentacion.component';
import { EstratificacionAsignarVisitadorComponent } from './modules/ciudadano/planeacion/estratificacion-asignar-visitador/estratificacion-asignar-visitador.component';
import { FormPredioComponent } from './shared/components/form-predio/form-predio.component';
import { ConsultaRiesgoPredioComponent } from './modules/ciudadano/planeacion/consulta-riesgo-predio/consulta-riesgo-predio.component';
import { IndicadorComponent } from './modules/ciudadano/planeacion/indicador/indicador.component';
import { FichaComponent } from './modules/funcionario/planeacion/sisben/ficha/ficha.component';
// import { FichaComponent } from './modules/funcionario/planeacion/sisben/ficha/ficha.component';


@NgModule({
  declarations: [
    AppComponent,
    FooterComponent,
    HeaderComponent,
    HeaderSmComponent,
    MenuComponent,
    HomeComponent,
    CarouselComponent,
    FilterPipe,
    FilterLengthPipe,
    FloorPipe,
    CeilPipe,
    CertificadoEstratificacionComponent,
    RegistroComponent,
    FormTitleComponent,
    IniciarSesionComponent,
    DatosComponent,
    BoxIndicadorComponent,
    BoxDependenciaComponent,
    AsignacionEstratificacionComponent,
    AsignacionEstratificacionListaProcesosComponent,
    RevisionEstratificacionComponent,
    DetalleProcesoComponent,
    LoadingComponent,
    InputComponent,
    SelectComponent,
    TextAreaComponent,
    ContainerFuncionarioComponent,
    ContainerCiudadanoComponent,
    CrearComponent,
    EmpaquetarComponent,
    CrearSisbenComponent,
    ListarTareasComponent,
    RegistroVisitaComponent,
    GestionVisitaComponent,
    RutaPaqueteComponent,
    InputFileComponent,
    InputRichComponent,
    ListarComponent,
    TableComponent,
    InputAutocompleteComponent,
    InputAutocompleteBarrioComponent,
    IndicadorCrearComponent,
    ListarIndicadorComponent,
    AlmacenarDatosIndicadorComponent,
    FormularioComponent,
    VisualizarFormularioComponent,
    FormsComponent,
    InputAutocompleteNpnComponent,
    ConsultaUsoSueloComponent,
    ImageButtonComponent,
    TableAsyncComponent,
    ConsultaNomenclaturaComponent,
    InputAutocompleteNpn2Component,
    AsignacionNomenclaturaComponent,
    VisitarComponent,
    GestionarComponent,
    FirmarComponent,
    EstratificacionAsignacionComponent,
    FormInformacionPersonaComponent,
    DocumentacionComponent,
    EstratificacionRevisionComponent,
    VerDocumentacionComponent,
    EstratificacionAsignarVisitadorComponent,
    FormPredioComponent,
    ConsultaRiesgoPredioComponent,
    IndicadorComponent,
    FichaComponent,
    // FichaComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    ToastrModule.forRoot(),
    BrowserAnimationsModule,
    ChartsModule,
    NgbModule,
    AngularEditorModule
  ],
  exports: [InputComponent],
  providers: [
        // {provide: APP_BASE_HREF, useValue: '/tramitesenlinea/'},
        {provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
        {provide: HTTP_INTERCEPTORS, useClass: LoadingInterceptor, multi: true },
        {provide: HTTP_INTERCEPTORS, useClass: AlertErrorInterceptor, multi: true },
        DatePipe
    ],
  bootstrap: [AppComponent]
})

export class AppModule {
    
}
