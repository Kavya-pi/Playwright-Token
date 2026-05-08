Feature: User Authentication for Token Booking System
  As a user
  I want to log in to the token booking system
  So that I can book tokens

  Background:
    Given the application is running
    And I navigate to the login page

  Scenario: Successful login with valid credentials
    When I enter valid user email
    And I enter valid user password
    And I click the login button
    Then I should be logged in successfully
    And I should see the dashboard page

  Scenario: Failed login with invalid email
    When I enter invalid email "invaliduser@example.com"
    And I enter valid user password
    And I click the login button
    Then I should see an error message
    And the error message should contain "Invalid credentials"

  Scenario: Failed login with invalid password
    When I enter valid user email
    And I enter invalid password "WrongPassword123"
    And I click the login button
    Then I should see an error message
    And the error message should contain "Invalid credentials"

  Scenario: Failed login with empty fields
    When I click the login button without entering credentials
    Then I should see a validation error
    And the validation error should contain "Email is required"
