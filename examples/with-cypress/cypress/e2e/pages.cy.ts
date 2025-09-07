




describe("Navigation", () => {
  it("should navigate to the about page", () => {
    
    cy.visit("http://localhost:3000/home");

    
    cy.get('a[href*="about"]').click();

    
    cy.url().should("include", "/home/about");

    
    cy.get("h1").contains("About");
  });
});
