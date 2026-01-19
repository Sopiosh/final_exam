describe('Authorization Tests', () => {

  beforeEach(() => {
    cy.fixture('user').as('userData');
  });

  it('AUTH-01: successful login', function () {

    cy.get('@userData').then((data) => {
      cy.login(data.validUser.email, data.validUser.password);
    });

    // Assertions
    cy.url().should('eq', 'https://testzootopia.loremipsum.ge/ka');
    cy.get('body').should('contain', 'ჩემი გვერდი');
  });

});
