Feature: Dashboard

    Background:
        Given user is on login page
        When user logs in
        Then user should land on dashboard page

    Scenario: Verify all dashboard sections are visible
        Given user is on dashboard page
        Then dashboard should display all sections