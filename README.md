Para ejecutar un test en particular
npx cypress run --spec "cypress/e2e/features/popup/popup.feature"

Para ejecutar todos los test
(Punto A)npx cypress run --spec "cypress/e2e/features/**/*.feature"

Para abrir la termina y ejecutar usando la interfaz 
npx cypress open

Si tengo varios scripts en el archivo package.json, para ejecutar cualquiera de ellos es através del siguiente comando:
npm run nombre-del-script
por ejemplo tengo un script:
"accor-popup": "npm run popup && npm run accordions",
"popup": "npx cypress run --spec \"cypress/e2e/features/popup/popup.feature\"",
"accordions": "npx cypress run --spec \"cypress/e2e/feature-files/accordions.feature\""
para ejecutarlo es npm run accor-popup (este script ejecutaría ambos test)
si hago npm run popup (solo ejecutaría uno de ellos)


Para terminar de generar el reporte a través del json generado en la carpeta de cypress/cucumberReports, se tiene que ejecutar el siguiente comando: 
Luego de ejecutar el (Punto A), que permite generar un archivo json, con este comando:
node cucumber-html-report.cjs (lo que hace es tomar ese json recientemente creado y con la ayuda de este archivo cjs crea el reporte)


Configuración para que funcione el reporte:
Para que funcione lo de la generación del reporte hace falta:
a) en el archivo package.json, debajo de donde dicen scripts agrego este bloque:
"cypress-cucumber-preprocessor": {
    "json": {
      "enabled": true,
      "output": "cypress/cucumberReports/results.json"
    }
  },
b) de esta pagina instalar:  https://www.npmjs.com/package/multiple-cucumber-html-reporter, 
este comando npm install multiple-cucumber-html-reporter --save-dev (en la consola donde tengo el proyecto)
c) crear un archivo y ponerlo en el path raiz del proyecto con el nombre de cucumber-html.report.cjs y adentro poner el contenido que está en la pagina mencionada en el punto a, en la parte de cucumber-js 2.x and lower, a este archivo hay que editar algunos campos en función de los datos de mi proyecto como donde están va a estar el reporte y el archivo json.