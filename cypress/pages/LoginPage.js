// class LoginPage {

//     visit() {
//         cy.visit('/login');
//     }

//     login() {

//         this.visit();

//         cy.url({ timeout: 20000 })
//             .should('include', 'authkit.app');

//         cy.origin(
//             'https://mystical-turtle-68-staging.authkit.app',
//             () => {

//                 cy.get('input[name="email"]', { timeout: 10000 })
//                     .should('be.visible')
//                     .type('ahsaanullah1081@gmail.com');

//                 cy.contains('button', 'Continue')
//                     .click();

//                 cy.get('input[name="password"]', { timeout: 15000 })
//                     .should('be.visible')
//                     .type('Timesolv@123.com', { log: false });

//                 cy.contains('button', 'Sign in')
//                     .click();
//             }
//         );
//     }
// }

// export default new LoginPage();

class LoginPage {

    visit() {
        cy.visit('/login');
    }

    login() {

        this.visit();

        cy.url({ timeout: 20000 })
            .should('include', 'authkit.app');

        cy.origin(
            'https://mystical-turtle-68-staging.authkit.app',
            () => {

                cy.get('input[name="email"]', { timeout: 10000 })
                    .should('be.visible')
                    .type('ahsaanullah1081@gmail.com');

                cy.contains('button', 'Continue')
                    .should('be.visible')
                    .click();

                cy.get('input[name="password"]', { timeout: 15000 })
                    .should('be.visible')
                    .type('Timesolv@123.com', { log: false });

                cy.contains('button', 'Sign in')
                    .should('be.visible')
                    .click();
            }
        );

        cy.url({ timeout: 30000 })
            .should('not.include', 'authkit.app');
    }

    verifyLoginSuccess() {
        cy.get('body').should('be.visible');
    }

    logout() {
        cy.contains('Logout').click({ force: true });
    }

    verifyLogoutSuccess() {
        cy.url().should('include', 'login');
    }
}

export default new LoginPage();

