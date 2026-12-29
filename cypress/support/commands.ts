import { loginPage } from '../pages/LoginPage';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      /**
       * Log in through the UI with the given user.
       * @example cy.login('tomsmith', 'SuperSecretPassword!')
       */
      login(username: string, password: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add('login', (username: string, password: string) => {
  loginPage.visit().login(username, password);
});

export {};
