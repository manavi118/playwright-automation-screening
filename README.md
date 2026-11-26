
# Playwright Automation Screening Task

## Project Overview

This project was developed as part of a QA automation screening assessment using Playwright and TypeScript.

It contains 10 automated test cases covering the Playwright documentation website and the TodoMVC application. The project uses the Page Object Model, reusable methods, data-driven test data and GitHub Actions for automated test execution.

## Technologies Used

- Playwright
- TypeScript
- Node.js
- npm
- Chromium
- GitHub Actions

## Websites Under Test

- Playwright Documentation: https://playwright.dev/
- TodoMVC: https://demo.playwright.dev/todomvc/

## Test Coverage

### Part 1 - Playwright Documentation

| Test ID | Test Scenario |
|---------|---------------|
| TC01 | Verify homepage title |
| TC02 | Verify Get started navigation |
| TC03 | Verify Installation heading |
| TC04 | Verify search functionality |

### Part 2 - TodoMVC

| Test ID | Test Scenario |
|---------|---------------|
| TC05 | Add three todos |
| TC06 | Complete a todo and verify counter |
| TC07 | Verify Active and Completed filters |
| TC08 | Edit a todo |
| TC09 | Delete a todo |
| TC10 | Clear completed todos |

## Project Structure

```text
playwright-automation-screening/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   └── TodoPage.ts
├── tests/
│   ├── docs.spec.ts
│   └── todo.spec.ts
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

## Prerequisites

- Node.js (LTS version)
- npm
- Internet connection

## Installation

1. Clone or download the repository.
2. Open a terminal in the project folder.
3. Install the project dependencies:

```bash
npm ci
```

4. Install the Chromium browser:

```bash
npx playwright install chromium
```

## Running the Tests

Run all test cases:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run only the Playwright documentation tests:

```bash
npx playwright test tests/docs.spec.ts
```

Run only the TodoMVC tests:

```bash
npx playwright test tests/todo.spec.ts
```

## Test Report

To view the generated HTML test report, run:

```bash
npx playwright show-report
```

The report displays passed, failed, flaky and skipped tests, along with execution details.

## Code Quality

- Page Object Model for TodoMVC interactions.
- Reusable methods to reduce code duplication.
- Role-based and placeholder-based locators.
- Independent test cases with beforeEach setup.
- Playwright assertions and condition-based waits.
- No hard-coded waits.
- Configured retries and trace collection.
- Two local workers to improve execution stability.

## Bonus Tasks

### Data-Driven Testing

Multiple todo items are stored in an array and added using a reusable method. This reduces repeated code and makes test data easier to maintain.

### GitHub Actions

A GitHub Actions workflow is configured to automatically execute the tests when code is pushed or a pull request targets the main or master branch.

The workflow installs the project dependencies and Chromium, runs the automated tests and uploads the HTML report as an artifact.

## Test Results

The latest local execution produced the following results:

| Result | Count |
|--------|-------|
| Total tests | 10 |
| Passed | 10 |
| Failed | 0 |
| Flaky | 0 |
| Skipped | 0 |


