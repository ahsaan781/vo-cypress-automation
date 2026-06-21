class TeachAIPage {

    uploadDocument() {

        cy.get('[data-test="sidebar-item"]', { timeout: 60000 })
            .contains('Teach AI')
            .click();

        cy.get('[data-test="teach-ai-add-file"]', { timeout: 60000 })
            .scrollIntoView()
            .should('be.visible')
            .click();

        cy.get('input[type="file"]', { timeout: 30000 })
            .selectFile('cypress/fixtures/dummy.pdf', {
                force: true
            });



        // Click Confirm

        cy.get('[data-test="teach-ai-add-file-footer-save"]', {

            timeout: 30000

        })

            .should('be.visible')

            .and('not.be.disabled')

            .click();

        // Wait for processing

        cy.wait(10000);

        cy.wait(5000);
    }
}

export default new TeachAIPage();