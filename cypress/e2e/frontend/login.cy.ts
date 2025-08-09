describe('Frontend - Login Page', () => {
  it('Should login successfully', () => {
    cy.visit('http://localhost:5173/login'); // URL frontend

    cy.get('input[placeholder="Email"]').type('test@example.com');
    cy.get('input[placeholder="Password"]').type('123456');
    cy.get('button').contains('Sign In').click();

    cy.url().should('include', '/todo');
    cy.contains('Start your Todo').should('exist');
  });
});
