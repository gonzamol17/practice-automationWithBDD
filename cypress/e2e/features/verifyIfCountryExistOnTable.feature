Feature: Sortable table population lookup

  As a user
  I want to search for a country in the sortable table
  So that I can see its population

  Scenario: Verify population of a specific country in the table
    Given the user is on the home page
    When the user navigates to the Tables section
    And the user searches for country "Japan"
    Then the population of the country should be displayed
