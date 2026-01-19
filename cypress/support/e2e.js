import './commands';

beforeEach(() => {
  cy.intercept(
    {
      method: 'GET',
      url: /facebook|fbcdn|xfbml/i
    },
    { body: '' }
  ).as('blockFacebook');
});
beforeEach(() => {
  // Facebook-ის დაბლოკვა (რაც უკვე გაქვს)
  cy.intercept(
    {
      method: 'GET',
      url: /facebook|fbcdn|xfbml/i
    },
    { body: '' }
  );

  // 🔹 პრობლემური avatar სურათის დაბლოკვა
  cy.intercept('GET', '**/72682292.jpg', {
    statusCode: 200,
    body: ''
  });
});
