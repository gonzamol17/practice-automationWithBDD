Feature: Form Field validations

  As a user
  I want to validate form field behavior
  So I can see warning messages when submitting empty forms

  Scenario: Verify required field warning when submitting empty form
    Given I am on the home page
    When I navigate to the Form Field page
    And I submit the form without filling any fields
    Then I should see the required field warning message