import LoginPage from '../pages/LoginPage';
import PublishSurveyPage from '../pages/PublishSurveyPage';

describe('Publish Survey', () => {

    it('Publish And Open Survey', () => {

        LoginPage.login();

        PublishSurveyPage.publishSurvey('remote');

    });

});