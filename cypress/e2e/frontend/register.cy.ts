describe("Register Page", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/register");
  });

  it("ควรแสดงฟอร์ม register และกรอกข้อมูลได้", () => {
    cy.get('input[placeholder="First Name"]').type('John');
    cy.get('input[placeholder="Last Name"]').type('Down');
    cy.get('input[placeholder="Email"]').type('john@example.com');
    cy.get('input[placeholder="Password (min 6 characters)"]').type('123456');
    cy.get("button[type='submit']").should("contain.text", "Register").click();
  });

  it("ไม่สามารถสมัครได้ถ้าไม่ได้กรอกข้อมูล", () => {
      cy.get("button.register-btn").click();

      cy.get('body').then($body => {
      cy.log($body.text());
    });
  });

  it("สมัครไม่สำเร็จถ้า email ซ้ำ", () => {
    // สมมติฟอร์มไม่มี username input เพราะใน handleRegister ไม่มี
    cy.get('input[placeholder="First Name"]').type('Existing');
    cy.get('input[placeholder="Last Name"]').type('User');
    cy.get('input[placeholder="Email"]').type("test@example.com"); // อีเมลซ้ำที่ backend รู้จัก
    cy.get('input[placeholder="Password (min 6 characters)"]').type("123456");
    cy.get("button[type='submit']").click();

    // ข้อความ error ต้องตรงกับ backend response
    cy.contains("Email already registered").should("exist");
  });

  it("สมัครสำเร็จแล้ว redirect ไปหน้า login", () => {
    const randomEmail = `user${Date.now()}@example.com`;
    cy.get('input[placeholder="First Name"]').type('New');
    cy.get('input[placeholder="Last Name"]').type('User');
    cy.get('input[placeholder="Email"]').type(randomEmail);
    cy.get('input[placeholder="Password (min 6 characters)"]').type("123456");
    cy.get("button[type='submit']").click();

    cy.url().should("include", "/login");
  });
});
