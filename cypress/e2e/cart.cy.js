describe('Cart Tests (without login)', () => {

  it('CART-01: add product to cart as guest', () => {

    cy.visit('/ka/products');

    cy.get('.product-item')
      .first()
      .find('div.product-cart')
      .click({ force: true });

    cy.get('#cart-items-count')
      .should('be.visible')
      .and('not.contain', '0');
  });

  it('CART-04: remove product from cart as guest', () => {

    cy.visit('/ka/cart');

    cy.get('body').then(($body) => {
      if ($body.find('.cart-item').length === 0) {
        cy.visit('/ka/products');

        cy.get('.product-item')
          .first()
          .find('div.product-cart')
          .click({ force: true });

        cy.visit('/ka/cart');
      }
    });

    cy.get('.cart-item')
      .first()
      .find('svg #trash-alt')
      .parents('button, a, div')
      .first()
      .click({ force: true });

    cy.get('#cart-items-count')
      .should('contain', '0');
  });

});
