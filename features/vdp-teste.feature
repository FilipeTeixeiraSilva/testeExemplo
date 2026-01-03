# language: en
Feature: SauceDemo Access and Login

  Scenario: Verify if the site is accessible
    Given I navigate to the SauceDemo site
    Then I should be on the login page

  Scenario Outline: Success login with valid user
    Given I navigate to the SauceDemo site
    When I login with user "<username>" and password "<password>"
    Then I should see the dashboard title "Products"
    And I should see the products "Sauce Labs Backpack, Sauce Labs Bike Light"

    Examples:
      | username      | password     |
      | standard_user | secret_sauce |

  Scenario: Validate component display order
    Given I navigate to the SauceDemo site
    When I login with user "standard_user" and password "secret_sauce"
    Then the component order should be "Header, Products, Footer"