Feature: Alert Pop Up
  Verify different types of alert popups

  Scenario: Verify Alert Pop Up
    Given I am on the Home page
    When I click on Popups button
    And I click on Alert Pop Up button
    Then I should see alert with text "Hi there, pal!"
