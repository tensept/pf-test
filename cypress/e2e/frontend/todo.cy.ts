describe("Todo Page", () => {
  const mockTodos = [
    {
      id: "1",
      title: "Buy milk",
      description: "2 liters of milk",
      color: "#ffc6cf",
      isDone: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      title: "Read book",
      description: "",
      color: "#aaf0d1",
      isDone: true,
      createdAt: new Date().toISOString(),
    },
  ];

  const mockUser = {
    firstName: "John",
    lastName: "Doe",
  };

  beforeEach(() => {
    cy.intercept("GET", "/api/todo", {
      statusCode: 200,
      body: { user: mockUser, todos: mockTodos },
    }).as("getTodos");

    cy.visit("http://localhost:5173/todo");
    cy.wait("@getTodos");
  });

  it("ควรแสดงรายการ todo และชื่อผู้ใช้", () => {
    cy.get("[data-cy='todo-item-wrapper'] .sticky-note").should(
      "have.length",
      mockTodos.length + 1 // +1 เพราะปุ่ม Add
    );
    cy.contains("John Doe").should("be.visible");
  });

  it("ควรเปิดฟอร์มเพิ่ม todo ได้", () => {
    cy.get(".add-button-box").click();
    cy.get("[data-cy='input-title']").should("be.visible");
  });

  it("ควรแสดง error ถ้าไม่กรอก title", () => {
    cy.get(".add-button-box").click();
    cy.get("[data-cy='submit']").click();
    cy.contains("Title is required").should("exist");
  });

  it("ควรสามารถเพิ่ม todo ใหม่ได้", () => {
    cy.intercept("PUT", "/api/todo", { statusCode: 200 }).as("addTodo");

    cy.get(".add-button-box").click();
    cy.get("[data-cy='input-title']").type("New task");
    cy.get("[data-cy='input-description']").type("Something to do");
    cy.get("[data-cy='submit']").click();

    cy.wait("@addTodo").its("request.body").should((body) => {
      expect(body.title).to.equal("New task");
      expect(body.description).to.equal("Something to do");
    });
  });

  it("ควรสามารถแก้ไข todo ได้", () => {
    cy.intercept("PATCH", "/api/todo", { statusCode: 200 }).as("updateTodo");

    cy.get(".note-actions .edit").first().click();
    cy.get("[data-cy='input-title']").clear().type("Updated title");
    cy.get("[data-cy='submit']").click();

    cy.wait("@updateTodo").its("request.body").should((body) => {
      expect(body.title).to.equal("Updated title");
    });
  });

  it("ควรสามารถลบ todo ได้", () => {
   cy.intercept('DELETE', '/api/todo').as('deleteTodo');

    cy.get('.icon-button.delete').first().click();

    cy.wait('@deleteTodo').its('request.body').should((body) => {
    expect(body).to.have.property('id');
    });

  });

  it("ควรสามารถ toggle ว่า todo เสร็จแล้ว", () => {
    cy.intercept("PATCH", "/api/todo", { statusCode: 200 }).as("toggleDone");

    cy.get("[data-cy='todo-item-done-toggle']")
    .first()
    .parent('label.custom-checkbox')
    .click();

    cy.wait("@toggleDone").its("request.body").should((body) => {
      expect(body).to.have.property("isDone");
    });
  });
});
