export class LoginPage {
  visit(): this {
    cy.visit('/login');
    return this;
  }

  usernameInput() {
    return cy.get('#username');
  }

  passwordInput() {
    return cy.get('#password');
  }

  submitButton() {
    return cy.get('button[type="submit"]');
  }

  flashMessage() {
    return cy.get('#flash');
  }

  logoutButton() {
    return cy.get('a[href="/logout"]');
  }

  login(username: string, password: string): void {
    this.usernameInput().clear().type(username);
    this.passwordInput().clear().type(password, { log: false });
    this.submitButton().click();
  }
}

export const loginPage = new LoginPage();
