Feature: Ads Pop-up Verification

  Scenario: Verify that selecting Ads option triggers a pop-up after some time
    Given I am on the home page
    When I click the Ads button
    Then I should see the Ads pop-up
    And I should see the label from the Ads page
