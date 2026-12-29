import { loginPage } from '../pages/LoginPage';

type User = { username: string; password: string };
type Users = Record<'valid' | 'invalidUsername' | 'invalidPassword', User>;

describe('Login', () => {
  let users: Users;

  before(() => {
    cy.fixture('users').then((data: Users) => {
      users = data;
    });
  });

  beforeEach(() => {
    loginPage.visit();
  });

  it('logs in with valid credentials and opens the secure area', () => {
    loginPage.login(users.valid.username, users.valid.password);

    cy.location('pathname').should('eq', '/secure');
    loginPage.flashMessage().should('contain.text', 'You logged into a secure area!');
  });

  it('logs out and returns to the login page', () => {
    loginPage.login(users.valid.username, users.valid.password);
    loginPage.logoutButton().click();

    cy.location('pathname').should('eq', '/login');
    loginPage.flashMessage().should('contain.text', 'You logged out of the secure area!');
  });

  const negativeCases: { name: string; user: keyof Users; message: string }[] = [
    { name: 'wrong username', user: 'invalidUsername', message: 'Your username is invalid!' },
    { name: 'wrong password', user: 'invalidPassword', message: 'Your password is invalid!' },
  ];

  negativeCases.forEach(({ name, user, message }) => {
    it(`shows an error for a ${name}`, () => {
      loginPage.login(users[user].username, users[user].password);

      cy.location('pathname').should('eq', '/login');
      loginPage.flashMessage().should('contain.text', message);
    });
  });

  it('blocks the secure area for a user who is not logged in', () => {
    cy.visit('/secure');

    cy.location('pathname').should('eq', '/login');
    loginPage.flashMessage().should('contain.text', 'You must login to view the secure area!');
  });

  it('logs in with the custom cy.login command', () => {
    cy.login(users.valid.username, users.valid.password);

    cy.location('pathname').should('eq', '/secure');
  });
});
