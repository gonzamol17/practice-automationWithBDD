Feature: Tooltip option inside Pop Up section
  As a user
  I want to navigate to the Pop Ups section
  So that I can verify the tooltip functionality

  Scenario: Verify tooltip functionality within Pop Up section
    Given I am on the Home page
    When I click on Pop Ups section
    And I select the Tooltip option
    Then I should see the Cool button tooltip displayed
