describe('UI elements', () => {
  context('Checkboxes', () => {
    it('checks and unchecks each checkbox', () => {
      cy.visit('/checkboxes');

      cy.get('#checkboxes input').eq(0).check().should('be.checked');
      cy.get('#checkboxes input').eq(1).uncheck().should('not.be.checked');
    });
  });

  context('Dropdown', () => {
    it('selects each option', () => {
      cy.visit('/dropdown');

      cy.get('#dropdown').select('Option 1').should('have.value', '1');
      cy.get('#dropdown').select('Option 2').should('have.value', '2');
    });
  });

  context('Add and remove elements', () => {
    it('adds three elements and removes one', () => {
      cy.visit('/add_remove_elements/');

      Cypress._.times(3, () => cy.contains('button', 'Add Element').click());
      cy.get('.added-manually').should('have.length', 3);

      cy.get('.added-manually').first().click();
      cy.get('.added-manually').should('have.length', 2);
    });
  });

  context('JavaScript alerts', () => {
    beforeEach(() => {
      cy.visit('/javascript_alerts');
    });

    it('accepts a JS alert', () => {
      cy.on('window:alert', (text) => {
        expect(text).to.equal('I am a JS Alert');
      });
      cy.contains('button', 'Click for JS Alert').click();

      cy.get('#result').should('have.text', 'You successfully clicked an alert');
    });

    it('cancels a JS confirm', () => {
      cy.on('window:confirm', () => false);
      cy.contains('button', 'Click for JS Confirm').click();

      cy.get('#result').should('have.text', 'You clicked: Cancel');
    });

    it('types into a JS prompt', () => {
      cy.window().then((win) => {
        cy.stub(win, 'prompt').returns('Zahid');
      });
      cy.contains('button', 'Click for JS Prompt').click();

      cy.get('#result').should('have.text', 'You entered: Zahid');
    });
  });
});
