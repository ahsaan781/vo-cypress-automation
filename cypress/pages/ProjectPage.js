class ProjectPage {

    createProject(description) {
timeout: 70000
        cy.get('[data-test="add-project-button"]')
            .should('be.visible')
            .click();

        cy.contains('AI Survey')
            .should('be.visible')
            .click();

        cy.get('[data-test="create-project-button"]')
            .should('be.visible')
            .click();

        cy.get('[data-test="generate-prompt-input"]')
            .should('be.visible')
            .clear()
            .type(description);

        cy.get('[data-test="generate-button"]')
            .should('be.visible')
            .click();

        // Wait for generation to finish
        cy.contains('Quality Assurance & Optimization', {
            timeout: 120000
        }).should('not.exist');
    }

    searchProject(description) {

        const keyword = description.split(' ')[0];

        cy.get('input[placeholder="Search projects..."]', {
            timeout: 30000
        })
            .clear()
            .type(keyword);

        cy.wait(2000);
    }

    verifyProjectCreated(description) {

        const keyword = description.split(' ')[0];

        cy.contains('[data-test="project-title"]', keyword, {
            matchCase: false,
            timeout: 30000
        }).should('be.visible');
    }

    publishProject() {

    cy.get('[data-test="publish-project-button"]', {
        timeout: 180000
    })
    .should('be.visible')
    .and('not.be.disabled')
    .click();
}
}

export default new ProjectPage();