import LoginPage from '../pages/LoginPage';

describe('Login', () => {

    it('Login Successfully', () => {

        // LoginPage.login(
        //     Cypress.env('email'),
        //     Cypress.env('password')
        // );


       // LoginPage.verifyLoginSuccess();
          LoginPage.login();
    });

});