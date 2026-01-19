Feature: Simple Table validation

  Scenario: Verify that a product exists in the Simple Table and display its price
    Given the user is on the home page
    When the user navigates to the Tables section
    And the user searches for the product "Marbles" in the Simple Table
    Then the product should be displayed with its price
