Feature: Accordions navigation

  As a user
  I want to navigate to the Accordions page
  So that I can expand an accordion and see the correct title

  Scenario: Verify accordion levels expand correctly
    Given I am on the home page
    When I click the Accordions button
    And I expand the accordion item
    Then I should see the accordion title "This is an accordion item."


