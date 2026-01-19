Feature: Sortable Table - Country search

  Scenario: Verify that searching for a country shows its name and population
    Given the user is on the tables page
    When the user searches for the country "Nigeria" in the sortable table
    Then the country "Nigeria" and its population should be displayed

