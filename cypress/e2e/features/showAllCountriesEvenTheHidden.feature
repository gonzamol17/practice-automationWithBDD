Feature: Sortable Table

  Scenario: Show all countries from Sortable Table including pagination
    Given the user is on the home page
    When the user navigates to the Tables section
    And the user gets all countries from the Sortable Table with "25" rows per page
    Then the list of countries should include:
      | India  |
      | Brazil |
      | Iran   |
