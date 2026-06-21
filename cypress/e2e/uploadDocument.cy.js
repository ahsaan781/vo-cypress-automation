import LoginPage from '../pages/LoginPage';
import TeachAIPage from '../pages/TeachAIPage';

describe('Teach AI - Upload Document', () => {

    before(() => {
        LoginPage.login();
    });

    it('Upload PDF Document Successfully', () => {

        TeachAIPage.uploadDocument();

    });

});