import LoginPage from '../pages/LoginPage';

Cypress.Commands.add('login', (email, password) => {

    LoginPage.login(email, password);

});