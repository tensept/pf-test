describe("Todo Backend API", () => {
  const url = "http://localhost:3000";
  let token: string;

  before(() => {
    // Register หรือ Login เพื่อเอา token
    cy.request({
      method: "POST",
      url: `${url}/auth/login`,
      body: {
        email: "test@example.com",
        password: "123456",
      },
    }).then((res) => {
      token = res.body.token;
    });
  });

  beforeEach(() => {
    // ส่ง token ใน request ที่ต้องการ auth
    cy.request({
      method: "POST",
      url: `${url}/todo/all`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  });

  it("should return todos as array", () => {
    cy.request({
      method: "GET",
      url: `${url}/todo`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.todos).to.be.an("array");
    });
  });
});
