Feature: Confirm Pop Up Cancel
  As a user
  I want to cancel a Confirm Pop Up
  So that I can verify the cancel functionality

  Scenario: Verify Confirm Pop Up when cancelling the action
    Given I am on the Home page
    When I click on Popups button
    And I click on Confirm Pop Up button and cancel the action
    Then I should see confirm message "Cancel it is!"

