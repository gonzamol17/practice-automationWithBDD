Feature: Verify first 10 countries in the sortable table

  As a user
  I want to check the first 10 countries in the sortable table
  So that I can ensure the data is correctly ordered

  Scenario: Validate the first 10 countries listed
    Given the user is on the home page
    When the user navigates to the Tables section
    Then the first 10 countries in the sortable table should be displayed correctly
