Feature: Token Booking
  As a logged-in user
  I want to book tokens
  So that I can use them at scheduled times

  Background:
    Given the application is running
    And I am logged in as a regular user
    And I navigate to the booking page

  Scenario: Book a token successfully
    When I select "Standard" token type
    And I enter a future date for booking
    And I enter a time for booking
    And I click the book button
    Then the booking should be successful
    And I should see a success confirmation message

  Scenario: Book multiple tokens
    When I book a "Standard" token for tomorrow at "10:00 AM"
    And I book another "Premium" token for tomorrow at "2:00 PM"
    Then I should have 2 bookings
    And both bookings should be listed in my bookings

  Scenario: Cannot book token with past date
    When I select "Standard" token type
    And I enter a past date for booking
    And I enter a time for booking
    And I click the book button
    Then I should see an error message
    And the error should indicate "Cannot book for past dates"

  Scenario: View all bookings
    Given I have 2 existing bookings
    When I navigate to the booking page
    Then I should see all my bookings listed
    And each booking should show token type, date, and time
