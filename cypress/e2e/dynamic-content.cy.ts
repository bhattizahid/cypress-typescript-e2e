describe('Dynamic content', () => {
  it('waits for hidden text to appear after loading', () => {
    cy.visit('/dynamic_loading/1');

    cy.get('#start button').click();
    cy.get('#loading').should('be.visible');

    // No fixed wait: Cypress retries until the text appears or the timeout ends
    cy.get('#finish h4', { timeout: 10000 }).should('be.visible').and('have.text', 'Hello World!');
  });

  it('waits for an element that is added to the page after loading', () => {
    cy.visit('/dynamic_loading/2');

    cy.get('#finish').should('not.exist');
    cy.get('#start button').click();

    cy.get('#finish h4', { timeout: 10000 }).should('have.text', 'Hello World!');
  });

  it('removes and adds back a checkbox without reloading the page', () => {
    cy.visit('/dynamic_controls');

    cy.contains('button', 'Remove').click();
    cy.get('#message').should('have.text', "It's gone!");
    cy.get('#checkbox').should('not.exist');

    cy.contains('button', 'Add').click();
    cy.get('#message').should('have.text', "It's back!");
  });
});
