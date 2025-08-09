describe('Backend - Auth API', () => {
  const apiUrl = 'http://localhost:3000';
  let token: string;

  before(() => {
    // Register user (ถ้า email ซ้ำจะไม่เป็น error)
    cy.request({
      method: 'POST',
      url: `${apiUrl}/register`,
      body: {
        email: 'test@example.com',
        password: '123456',
        firstName: 'Test',
        lastName: 'User'
      },
      failOnStatusCode: false // ไม่ให้ Cypress fail ถ้า 400 (user ซ้ำ)
    }).then(() => {
      // Login เพื่อเอา token
      cy.request('POST', `${apiUrl}/auth/login`, {
        email: 'test@example.com',
        password: '123456'
      }).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body).to.have.property('token');
        token = res.body.token;
      });
    });
  });

  it('Should return todos with valid token', () => {
    cy.request({
        method: 'GET',
        url: `${apiUrl}/todo`,
        headers: {
        Authorization: `Bearer ${token}`,
        },
    }).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body.todos).to.be.an('array'); // ✅ ตรวจตรง todos
        expect(res.body.todos.length).to.be.greaterThan(0); // ✅ มีอย่างน้อย 1 todo
    });
    });


  it('Should reject request without token', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/todo`,
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.eq(401);
    });
  });
});
