Feature: Simple Table - Total sum of products

  Scenario: Calculate the total sum of all products in the Simple Table
    Given the user is on the home page
    When the user navigates to the Tables section
    And the user calculates the total sum of products from the Simple Table
    Then the total amount should be correctly calculated


