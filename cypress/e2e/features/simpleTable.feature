Feature: Simple Table

  Scenario: Read data from Simple Table
    Given the user is on the home page
    When the user navigates to the Tables section
    And the user reads the Simple Table data
    Then the Simple Table should be displayed with data

