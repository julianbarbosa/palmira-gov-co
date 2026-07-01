import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './modules/ciudadano/common/home/home.component';
import { IniciarSesionComponent } from './modules/ciudadano/common/iniciar-sesion/iniciar-sesion.component';
import { CertificadoEstratificacionComponent } from './modules/ciudadano/planeacion/certificado-estratificacion/certificado-estratificacion.component';
import { RegistroComponent } from './modules/ciudadano/common/registro/registro.component';
import { DatosComponent } from './modules/ciudadano/planeacion/datos/datos.component';
import { AsignacionEstratificacionComponent } from './modules/ciudadano/planeacion/asignacion-estratificacion/asignacion-estratificacion.component';
import { RevisionEstratificacionComponent } from './modules/ciudadano/planeacion/revision-estratificacion/revision-estratificacion.component';
import { AsignacionEstratificacionListaProcesosComponent } from './modules/ciudadano/planeacion/asignacion-estratificacion-lista-procesos/asignacion-estratificacion-lista-procesos.component';
import { DetalleProcesoComponent } from './modules/ciudadano/common/detalle-proceso/detalle-proceso.component';
import { ContainerFuncionarioComponent } from './modules/funcionario/common/container-funcionario/container-funcionario.component';
import { ContainerCiudadanoComponent } from './modules/ciudadano/common/container-ciudadano/container-ciudadano.component';
import { CrearComponent as CrearTramiteComponent } from './modules/funcionario/planeacion/tramite/crear/crear.component';
import { ListarComponent as ListarTramiteComponent } from './modules/funcionario/planeacion/tramite/listar/listar.component';
import { AuthGuard } from './core/guards/auth.guard';
import { EmpaquetarComponent } from './modules/funcionario/planeacion/sisben/empaquetar/empaquetar.component';
import { CrearSisbenComponent } from './modules/funcionario/planeacion/sisben/crear-sisben/crear-sisben.component';
import { ListarTareasComponent } from './modules/funcionario/common/listar-tareas/listar-tareas.component';
import { GestionVisitaComponent } from './modules/funcionario/planeacion/solicitud-asignacion/gestion-visita/gestion-visita.component';
import { RutaPaqueteComponent as SisbenRutaPaqueteComponent } from './modules/funcionario/planeacion/sisben/ruta-paquete/ruta-paquete.component';
import { RegistroVisitaComponent } from './modules/funcionario/planeacion/sisben/registro-visita/registro-visita.component';
import { IndicadorCrearComponent } from './modules/funcionario/planeacion/indicador/indicador-crear/indicador-crear.component';
import { ListarIndicadorComponent } from './modules/funcionario/planeacion/indicador/listar-indicador/listar-indicador.component';
import { AlmacenarDatosIndicadorComponent } from './modules/funcionario/planeacion/indicador/almacenar-datos-indicador/almacenar-datos-indicador.component';
import { FormularioComponent } from './modules/funcionario/planeacion/tramite/formulario/formulario.component';
import { VisualizarFormularioComponent } from './modules/funcionario/planeacion/tramite/visualizar-formulario/visualizar-formulario.component';
import { ConsultaUsoSueloComponent } from './modules/ciudadano/planeacion/consulta-uso-suelo/consulta-uso-suelo.component';
import { ConsultaNomenclaturaComponent } from './modules/ciudadano/planeacion/consulta-nomenclatura/consulta-nomenclatura.component';
import { AsignacionNomenclaturaComponent } from './modules/ciudadano/planeacion/asignacion-nomenclatura/asignacion-nomenclatura.component';
// import { VisitarComponent as VisitarEstratificacionComponent} from './modules/funcionario/planeacion/estratificacion/visitar/visitar.component';
import { GestionarComponent as GestionarEstratificacionComponent, GestionarComponent } from './modules/funcionario/planeacion/estratificacion/gestionar/gestionar.component';
import { FirmarComponent as FirmarEstratificacionComponent} from './modules/funcionario/planeacion/estratificacion/firmar/firmar.component';
import { EstratificacionAsignacionComponent } from './modules/ciudadano/planeacion/estratificacion-asignacion/estratificacion-asignacion.component';
import { EstratificacionRevisionComponent } from './modules/ciudadano/planeacion/estratificacion-revision/estratificacion-revision.component';
import { EstratificacionAsignarVisitadorComponent } from './modules/ciudadano/planeacion/estratificacion-asignar-visitador/estratificacion-asignar-visitador.component';
import { ConsultaRiesgoPredioComponent } from './modules/ciudadano/planeacion/consulta-riesgo-predio/consulta-riesgo-predio.component';
import { IndicadorComponent } from './modules/ciudadano/planeacion/indicador/indicador.component';
import { FichaComponent } from './modules/funcionario/planeacion/sisben/ficha/ficha.component';



const routes: Routes = [
    
    
    //Funcionario
    {   path: 'funcionario', 
        component: ContainerFuncionarioComponent,
        canActivate: [AuthGuard],
        data: {permissions: ['funcionario']},
        children: [
            //Common
            { path: 'planeacion/mis-actividades/mis-tareas', component: ListarTareasComponent},
            
            //Trámites
            { path: 'planeacion/tramite/crear', component :CrearTramiteComponent, canActivate: [AuthGuard],  data: {permissions: ['tramite_crear', 'tramite_editar']}},
            { path: 'planeacion/tramite/crear/:id', component :CrearTramiteComponent, canActivate: [AuthGuard],  data: {permissions: ['tramite_crear', 'tramite_editar']}},
            { path: 'planeacion/tramite/listar', component :ListarTramiteComponent, canActivate: [AuthGuard],  data: {permissions: ['tramite_crear', 'tramite_editar']}},
            { path: 'planeacion/tramite/formulario/:id', component :FormularioComponent},
            { path: 'planeacion/tramite/visualizar-formulario/:id', component :VisualizarFormularioComponent},

            //Sisben
            { path: 'planeacion/sisben/empaquetar', component: EmpaquetarComponent, canActivate: [AuthGuard],  data: {permissions: ['sisben-empaquetar']}},
            { path: 'planeacion/sisben/crear', component: CrearSisbenComponent, canActivate: [AuthGuard],  data: {permissions: ['sisben-crear']}},
            { path: 'planeacion/sisben/validar/:id', component: FichaComponent, canActivate: [AuthGuard],  data: {permissions: ['sisben-crear']}},
            { path: 'planeacion/sisben/ruta-paquete/:id', component: SisbenRutaPaqueteComponent, canActivate: [AuthGuard],  data: {permissions: ['sisben-empaquetar']}},
            { path: 'planeacion/sisben/listar-empaquetar/:id', component: RegistroVisitaComponent, canActivate: [AuthGuard],  data: {permissions: ['finalizar_visita']}},
            
            //Indicador
            { path: 'planeacion/indicador/crear', component: IndicadorCrearComponent, canActivate: [AuthGuard],  data: {permissions: ['indicador_crear']}},
            { path: 'planeacion/indicador/listar', component: ListarIndicadorComponent, canActivate: [AuthGuard],  data: {permissions: ['indicador_listar']}} ,
            { path: 'planeacion/indicador/datos/:id', component: AlmacenarDatosIndicadorComponent, canActivate: [AuthGuard],  data: {permissions: ['indicador_cargar_datos']}},
            
            //Estratificación
            // { path: 'planeacion/estratificacion/visitar/:instancia_id', component: VisitarEstratificacionComponent},
            { path: 'planeacion/estratificacion/gestionar/:instancia_id', component: GestionarEstratificacionComponent},
            { path: 'planeacion/estratificacion/firmar/:instancia_id', component: FirmarEstratificacionComponent},
            { path: 'planeacion/estratificacion/gestion-visita/:instancia_id', component: GestionVisitaComponent},
        ]
    },
    { path: 'funcionario/iniciar-sesion', component: IniciarSesionComponent },
    
    //Ciudadano
    { path: '', component: ContainerCiudadanoComponent,
        children: [
            { path: '',  component: HomeComponent },
            { path: 'registrarse', component: RegistroComponent },
            { path: 'iniciar-sesion', component: IniciarSesionComponent },
            { path: 'iniciar-sesion/:returnto', component: IniciarSesionComponent },
            { path: 'detalle-proceso/:proceso_id', component: DetalleProcesoComponent },

            ///Planeación colocar primero estratificacion
            /***  Siguientes 3 rutas son las recien creadas  ***/
            { path: 'planeacion/estratificacion/asignacion', component: EstratificacionAsignacionComponent, canActivate: [AuthGuard], data: {permissions: ['solicitar_asignacion']}},
            { path: 'planeacion/estratificacion/revision/:id', component: EstratificacionRevisionComponent, canActivate: [AuthGuard], data: {permissions: ['solicitar_revision']}},
            { path: 'planeacion/estratificacion/asignacion-visitador/:id', component: EstratificacionAsignarVisitadorComponent, canActivate: [AuthGuard], data: {permissions: ['solicitar_revision']}},
            // { path: 'planeacion/revision-estratificacion', component: RevisionEstratificacionComponent, canActivate: [AuthGuard], data: {permissions: ['solicitar_revision']}},
            // { path: 'planeacion/estratificacion/revisionn', component: RevisionEstratificacionComponent},
            { path: 'planeacion/gestion-visita', component: GestionVisitaComponent, canActivate: [AuthGuard], data: {permissions: ['gestionar_visita']}},
            { path: 'planeacion/asignacion-estratificacion-lista-procesos', component: AsignacionEstratificacionListaProcesosComponent, canActivate: [AuthGuard], data: {permissions: ['lista_procesos']}},            
            
            { path: 'planeacion/estratificacion/asignacion', component: AsignacionEstratificacionComponent},
            { path: 'planeacion/consulta-estratificacion', component: CertificadoEstratificacionComponent},
            { path: 'planeacion/consulta-riesgo-predio', component: ConsultaRiesgoPredioComponent},
            { path: 'planeacion/datos', component: DatosComponent},
            { path: 'planeacion/indicador/:id', component: IndicadorComponent},
            { path: 'planeacion/consulta-uso-de-suelo', component: ConsultaUsoSueloComponent},
            { path: 'planeacion/consulta-nomenclatura', component: ConsultaNomenclaturaComponent},
            { path: 'planeacion/asignacion-nomenclatura', component: AsignacionNomenclaturaComponent},
            { path: 'planeacion/estratificacion/gestionar', component: RevisionEstratificacionComponent},
            { path: 'planeacion/estratificacion/gestion-visita/:instancia_id', component: GestionVisitaComponent},
            
            //Sisbén
            { path: 'planeacion/sisben/crear', component: CrearSisbenComponent}
        ]
    }
];

@NgModule({
    imports: [RouterModule.forRoot(routes
    //  ,{useHash: true}
    // ,{ onSameUrlNavigation: 'reload' }
    )],
    exports: [RouterModule]
})
export class AppRoutingModule { 
    
}
