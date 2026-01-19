Cypress.Commands.add('login', (email, password) => {
  cy.visit('/ka');

  cy.get('header .srch-cart-prof > a.iprof')
    .filter(':visible')
    .first()
    .then(($btn) => {
      cy.wrap($btn).click({ force: true });
    });

  cy.get('form.input-shablon', { timeout: 15000 })
    .should('be.visible');

  cy.get('input[name="login_email"]').clear().type(email);
  cy.get('input[name="login_password"]').clear().type(password);

  cy.get('form.input-shablon')
    .find('button.form-button')
    .eq(0)
    .click({ force: true });
});
