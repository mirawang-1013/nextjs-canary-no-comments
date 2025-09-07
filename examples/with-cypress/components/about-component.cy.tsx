import AboutComponent from "./about-component";






describe("<AboutComponent />", () => {
  it("should render and display expected content in a Client Component", () => {
    
    cy.mount(<AboutComponent />);

    
    cy.get("h1").contains("About Page");

    
    
    cy.get('a[href="/"]').should("be.visible");
  });
});


export {};
