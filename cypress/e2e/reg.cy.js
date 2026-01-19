describe('Registration Tests', () => {

  beforeEach(() => {
    cy.visit('/ka/register');
    cy.fixture('user').as('userData');
  });

  it('REG-02: empty form should not submit', () => {
    cy.get('button.regsub').click();

    cy.url().should('include', '/register');
    cy.get('input[name="reg_email"]').should('exist');
  });

  it('REG-03: invalid email validation', function () {
    cy.get('@userData').then((data) => {
      cy.get('input[name="reg_email"]').type(data.invalidEmail);
      cy.get('input[name="reg_password"]').type(data.validUser.password);
      cy.get('input[name="reg_password_confirmation"]').type(data.validUser.password);
    });

    cy.get('button.regsub').click();

    cy.url().should('include', '/register');
    cy.get('input[name="reg_email"]').should('have.css', 'border-color');
  });

});
