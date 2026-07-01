# palmiraFrontCiudadano

Este proyecto es generado con Angular 11 para la Alcaldía de Palmira.

## Información para el desarrollador

* Instalar dependencias ejecutar `npm install` ó `npm i`
* Compilar y correr la aplicación `ng serve`

## Estructura de Proyecto 
https://blog.rootnite.com/development/angular/como-definir-una-estructura-de-carpetas-altamente-escalable-para-su-proyecto-angular/

|-- app
     |-- modules
       |-- home
           |-- [+] components
           |-- [+] pages
           |-- home-routing.module.ts
           |-- home.module.ts
     |-- core
       |-- [+] authentication
       |-- [+] footer
       |-- [+] guards
       |-- [+] interceptors
       |-- [+] mocks
       |-- [+] services
       |-- [+] header
       |-- core.module.ts
       |-- ensureModuleLoadedOnceGuard.ts
       |-- logger.service.ts
     |
     |-- shared
          |-- [+] components
          |-- [+] directives
          |-- [+] pipes
          |-- [+] models
     |
     |-- [+] configs
|-- assets
     |-- scss
          |-- [+] partials
          |-- _base.scss
          |-- styles.scss