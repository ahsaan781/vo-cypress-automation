class PublishSurveyPage {

    publishSurvey(projectName = 'frictiontest') {

        // Search Project
        cy.get('input[placeholder="Search projects..."]', {
            timeout: 60000
        })
            .should('be.visible')
            .clear()
            .type(projectName);

        cy.wait(3000);

        // Open First Project
        cy.get('[data-test="project-info"]', {
            timeout: 60000
        })
            .first()
            .should('be.visible')
            .click();

        // Publish Project
        cy.get('[data-test="publish-project-button"]', {
            timeout: 60000
        })
            .should('be.visible')
            .click();

        // Wait for publish modal
        cy.get('[data-test="publish-link-display"]', {
            timeout: 60000
        })
            .should('be.visible');

        // Fetch Survey URL and Open It
        cy.get('[data-test="publish-link-display"]')
            .invoke('text')
            .then((surveyUrl) => {

                const url = surveyUrl.trim();

                cy.log('Survey URL: ' + url);

                expect(url).to.contain('/survey/project/');

                cy.visit(url);

                // Close popup if present
                cy.get('body')
                    .click(10, 10, { force: true });

                cy.wait(2000);

                // Click first question
                cy.get('[data-test="form-section-accordion-item"] button')
                    .first()
                    .click({ force: true });

                cy.wait(1000);

                // Handle all dropdown questions
                cy.get('body').then(($body) => {

                    if ($body.find('[data-test="select-input-inactive"]').length > 0) {

                        cy.get('[data-test="select-input-inactive"]').each(($dropdown) => {

                            cy.wrap($dropdown)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(500);

                            cy.get('[role="option"]')
                                .first()
                                .click({ force: true });

                            cy.wait(500);
                        });
                    }
                });

                // Handle ranking question
                cy.get('body').then(($body) => {

                    if ($body.find('[data-test="ranking-input-inactive"]').length > 0) {

                        cy.get('[data-test="ranking-input-inactive"]')
                            .scrollIntoView()
                            .click({ force: true });

                        cy.wait(1000);

                        cy.get('[data-test="ranking-sortable-item"]')
                            .each(($item) => {

                                cy.wrap($item)
                                    .click({ force: true });

                                cy.wait(300);
                            });

                        cy.get('body').click(0, 0, { force: true });

                        cy.wait(1000);
                    }
                });

                // Fill text questions
                cy.get('body').then(($body) => {

                    if ($body.find('[data-test="open-ended-textarea"]').length > 0) {

                        cy.get('[data-test="open-ended-textarea"]')
                            .each(($textarea, index) => {

                                cy.wrap($textarea)
                                    .click({ force: true })
                                    .type(
                                        `Automation testing response ${index + 1}`,
                                        { force: true }
                                    );
                            });
                    }
                });

                cy.wait(2000);

                // Submit Survey
                cy.contains('button', /submit/i, {
                    timeout: 60000
                })
                    .scrollIntoView()
                    .click({ force: true });

                cy.wait(5000);

                // Verify Submission
                cy.contains(/thank|submitted|response/i, {
                    timeout: 60000
                })
                    .should('be.visible');
            });
    }
}

export default new PublishSurveyPage();