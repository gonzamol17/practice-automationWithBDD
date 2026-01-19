class TablesPage {
  get dataSimpleTable() {
    return cy.get("#post-1076>div>figure>table");
  }

  get dataSortableTable() {
    return cy.get("#tablepress-1");
  }

  get selectDropDownPaginationSortableTable() {
    return cy.get("#dt-length-0");
  }

  get paginationElementFromSortableTable() {
    return cy.get("button.dt-paging-button.next");
  }

  get searchBoxSortableTable() {
    return cy.get("#dt-search-0");
  }
  

  selectTheDropdownForSortableTable(pag) {
    this.selectDropDownPaginationSortableTable.scrollIntoView();
    this.selectDropDownPaginationSortableTable.should("be.visible").select(pag);
  }

  showMeDataSimpleTable() {
    // Seleccionamos la tabla y luego iteramos sobre las filas del tbody
    this.dataSimpleTable.within(() => {
      cy.get("tbody tr").each((row, index) => {
        // Dentro de cada fila, obtenemos todas las celdas 'td'
        cy.wrap(row)
          .find("td")
          .each((cell) => {
            // Extraemos y mostramos el texto de cada celda
            cy.wrap(cell)
              .invoke("text")
              .then((text) => {
                // Imprimimos el texto de cada celda
                cy.log(text.trim());
              });
          });
      });
    });
  }

  getPriceOfProduct(productName) {
    let foundPrice = null;

  return this.dataSimpleTable
    .find("tbody tr")
    .not(":first") // ignorar header
    .then(($rows) => {
      // Iterar sobre cada fila
      const promises = [];
      $rows.each((index, row) => {
        const $cells = Cypress.$(row).find("td");
        const itemText = $cells.eq(0).text().trim().toLowerCase();
        if (itemText === productName.trim().toLowerCase()) {
          foundPrice = $cells.eq(1).text().trim();
          return false; // rompe el each de jQuery
        }
      });
      return foundPrice; // null si no se encuentra
    });
  }


  doTheTotalSumOfProducts() {
   let total = 0;

  return this.dataSimpleTable
    .find("tbody tr")
    .not(":first")
    .each(($row) => {
      cy.wrap($row)
        .find("td")
        .eq(1)
        .invoke("text")
        .then((price) => {
          total += Number(price.replace("$", "").trim());
        });
    })
    .then(() => {
      cy.log(`Total calculado dinámicamente: ${total}`);
      return cy.wrap(total);
    });
  }


  showMeDataSortableTable() {
    // Seleccionamos la tabla y luego iteramos sobre las filas del tbody
    this.dataSortableTable.within(() => {
      cy.get("tbody tr").each((row, index) => {
        // Dentro de cada fila, obtenemos la celda de la segunda columna (índice 1)
        cy.wrap(row)
          .find("td")
          .eq(1)
          .invoke("text")
          .then((text) => {
            // Imprimimos el texto de la segunda celda, que es el nombre del país
            cy.log(text);
          });
      });
    });
  }

  giveMeTheFirstListOfCountriesFromSortableTable() {
    let countriesArray = []; // Array para almacenar los nombres de los países
    this.dataSortableTable.within(() => {
      cy.get("tbody tr").each((row, index) => {
        // Dentro de cada fila, obtenemos la celda de la segunda columna (índice 1)
        cy.wrap(row)
          .find("td")
          .eq(1)
          .invoke("text")
          .then((text) => {
            // Agregamos el nombre del país al array
            countriesArray.push(text.trim());
          });
      });
    });
    // Retornamos el array con los nombres de los países
    return cy.wrap(countriesArray);
  }

  // Método que captura todos los países de la tabla con paginación
  // imprime el nombre de todos los paises no importa en que página esté
  // falta corregir algo en la funcionalidad ya que muestra mas registros que los que
  //realmente existe (no estoy usando todavía este método)
  getAllCountriesVisibleAndNotVisible() {
    let countriesArray = []; // Array para almacenar los países

    // Función para capturar los países de la página actual
    const captureCountries = () => {
      cy.get("tbody tr").each((row) => {
        // Obtener el texto de la segunda columna (índice 1) que contiene el país
        cy.wrap(row)
          .find("td")
          .eq(1)
          .invoke("text")
          .then((text) => {
            countriesArray.push(text.trim()); // Agregar al array de países
          });
      });
    };

    // Función para ir a la siguiente página
    const goToNextPage = () => {
      cy.get("button.dt-paging-button.next")
        .should("not.have.class", "disabled")
        .click();
    };

    // Función recursiva para recorrer todas las páginas
    const traversePages = () => {
      // Capturamos los países de la página actual
      captureCountries();

      // Comprobamos si hay más páginas y seguimos recorriendo
      cy.get("button.dt-paging-button.next").then(($pagination) => {
        if (!$pagination.hasClass("disabled")) {
          goToNextPage();
          cy.wait(1000); // Espera para que cargue la siguiente página, ajusta el tiempo si es necesario
          traversePages(); // Recursión para continuar con la siguiente página
        } else {
          // Si no hay más páginas, terminamos
          cy.log("Se han capturado todos los países.");
          cy.log("Total de países:", countriesArray.length);
          cy.log("Países:", countriesArray);
          return cy.wrap(countriesArray); // Retornamos los países capturados
        }
      });
    };
    // Empezamos el recorrido de las páginas
    traversePages();
    // Al final, retornamos el array con los países
    return cy.wrap(countriesArray);
    //cy.log('Countries:', countries.join(', '));
  }

  
  getAllCountriesVisibleAndNotVisible1(pagina) {
  this.selectTheDropdownForSortableTable(pagina);

  return this.dataSortableTable
    .find("tbody tr td:nth-child(2)")
    .then(($cells) => {
      const countriesArray = [...$cells].map(cell =>
        cell.innerText.trim()
      );

      return countriesArray; // ✅ array plano y estable
    });
}


  getPopulationOfCountry(countryName) {
    let found = false;  // Variable para saber si encontramos el país
    this.selectDropDownPaginationSortableTable.scrollIntoView();

    return new Cypress.Promise((resolve, reject) => {
      let found = false;  // Variable para saber si encontramos el país
      let pageIndex = 0;
      let countryData = {}; // Para almacenar el país y la población encontrados

      // Método para recorrer las páginas
      const checkPage = () => {
        // Recorrer las filas de la tabla
        cy.get('tbody tr').each(($row) => {
          // Buscar el país en la columna 2 (index 1)
          const country = $row.find('td').eq(1).text().trim(); // Columna 2 (país)
          
          if (country === countryName) {
            // Si el país coincide, extraer la población (columna 3, index 2)
            const population = $row.find('td').eq(2).text().trim(); // Columna 3 (población)
            countryData = { country, population }; // Almacenamos la información
            found = true;  // Marca que el país fue encontrado
            return false;  // Detiene el recorrido de las filas
          }
        }).then(() => {
          if (found) {
            // Si el país fue encontrado, resolvemos la promesa con los datos
            resolve(countryData);
          } else {
            // Si no se encontró el país, verificamos si hay más páginas
            this.paginationElementFromSortableTable.then(($next) => {
              if ($next.is(':visible') && pageIndex < 3) {
                // Si el botón de siguiente página está visible, lo presionamos
                pageIndex++;
                $next.click();
                cy.wait(1000);  // Esperamos un poco para que cargue la nueva página
                checkPage();  // Llamamos a la función de nuevo para buscar en la nueva página
              } else {
                // Si no hay más páginas, mostramos mensaje de que no se encontró el país
                cy.log(`El país ${countryName} no se encuentra en la tabla.`);
                reject(`El país ${countryName} no se encuentra en la tabla.`);
              }
            });
          }
        });
      };

      // Iniciar la búsqueda en la primera página
      checkPage();
    });
  }
      
  searchAParticularCountryFromSearchBoxOnSortableTable(country) {
    this.searchBoxSortableTable.type(country)
    
  }

  showMeCountryNameAndPopulation() {
    let result = {};
    // Seleccionamos la tabla y luego iteramos sobre las filas del tbody
    this.dataSortableTable.should('be.visible').within(() => {
      cy.get("tbody tr").each((row, index) => {
        // Ignoramos la primera fila que podría ser la cabecera
        //if (index === 0) return; // Salta la cabecera si es la primera fila
  
        // Dentro de cada fila, obtenemos todas las celdas 'td'
        cy.wrap(row)
          .find("td")
          .eq(1) // Obtenemos la columna 2 (país)
          .invoke("text")
          .then((countryText) => {
            result.country = countryText.trim();
            // Imprimimos el nombre del país (columna 2)
            cy.log(`País: ${countryText.trim()}`);
              
            // Ahora obtenemos la población de la columna 3 (índice 2)
            cy.wrap(row)
              .find("td")
              .eq(2) // Columna 3 (población)
              .invoke("text")
              .then((populationText) => {
                result.population = populationText.trim();
                // Imprimimos la población
                cy.log(`Población: ${populationText.trim()}`);
                cy.wrap(result).as('countryData');
              });
          });
      });
    });
   return cy.get('@countryData');
  }
  
             
            


}
export default TablesPage;
