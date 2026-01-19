Feature: Sortable Table

  Scenario: Mostrar todos los countries de la tabla ordenable
    Given the user is on the home page
    When the user navigates to the Tables section
    Then all countries from the sortable table are displayed
