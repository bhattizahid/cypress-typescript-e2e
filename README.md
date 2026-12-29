# Cypress + TypeScript End-to-End Tests

![Cypress Tests](https://github.com/bhattizahid/cypress-typescript-e2e/actions/workflows/cypress.yml/badge.svg)
![Cypress](https://img.shields.io/badge/Cypress-17202C?logo=cypress&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

End-to-end tests written in **Cypress** and **TypeScript** for [The Internet](https://the-internet.herokuapp.com), a public website made for practising test automation.

## What It Tests

| Area | Checks |
| --- | --- |
| Login | Valid login, logout, wrong username, wrong password, secure page without login, custom `cy.login` command |
| UI elements | Checkboxes, dropdown, adding and removing elements |
| JavaScript pop-ups | Alert, confirm (cancel), prompt (typed text) |
| Dynamic content | Hidden text that appears after loading, elements added after loading, controls removed and added back |
| HTTP checks | Status codes 200, 301, 404, 500 with `cy.request`, page response time |

## Key Features

- **TypeScript** — type-safe tests, checked in CI with `tsc`
- **Page Object Model** — the login page lives in `cypress/pages/LoginPage.ts`
- **Custom command** — `cy.login()`, with type definitions
- **Fixtures** — test users are kept in `cypress/fixtures/users.json`
- **Data-driven tests** — one test runs for several inputs
- **No fixed waits** — uses Cypress's built-in retrying instead of `cy.wait(5000)`
- **Stubs** — `cy.stub()` controls the browser's prompt pop-up
- **UI and API in one suite** — `cy.request()` checks HTTP status codes
- **CI/CD** — GitHub Actions runs the suite in Chrome on every push and every Monday

## Project Structure

```
cypress-typescript-e2e/
├── .github/workflows/cypress.yml
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.ts
│   │   ├── ui-elements.cy.ts
│   │   ├── dynamic-content.cy.ts
│   │   └── http-status.cy.ts
│   ├── fixtures/users.json
│   ├── pages/LoginPage.ts
│   └── support/
│       ├── commands.ts
│       └── e2e.ts
├── cypress.config.ts
├── tsconfig.json
└── package.json
```

## How to Run

```bash
git clone https://github.com/bhattizahid/cypress-typescript-e2e.git
cd cypress-typescript-e2e
npm install

npm run cy:open       # open the Cypress app and watch tests run
npm test              # run all tests in the terminal
npm run test:smoke    # run only the login tests
npm run typecheck     # check TypeScript types
```

## Author

**Zahid Nawaz** — Senior Software Quality Assurance Engineer
[LinkedIn](https://linkedin.com/in/forzahid1)
