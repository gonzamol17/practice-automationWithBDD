Feature: Confirm Pop Up OK
  As a user
  I want to accept a Confirm Pop Up
  So that I can verify the OK functionality

  Scenario: Verify Confirm Pop Up when accepting the action
    Given I am on the Home page
    When I click on Popups button
    And I click on Confirm Pop Up button and accept the action
    Then I should see confirm message "OK it is!"

