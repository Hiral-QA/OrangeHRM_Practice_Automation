Feature: My Info Page Navigation & Personal Details Verification

    Background:
        Given user is on login page
        When user logs in
        Then user should land on dashboard page

    @personal-navigation
    Scenario: Navigate to Personal Details section
        When user clicks on My Info menu
        Then My Info page should be displayed

    @personal-validation
    Scenario: Verify Personal Details fields are visible
        When user clicks on My Info menu
        Then Personal Details section should be visible
        And First Name field should be visible
        And Middle Name field should be visible
        And Last Name field should be visible
        And Employee Id field should be visible
        And Gender Radio Button should be visible