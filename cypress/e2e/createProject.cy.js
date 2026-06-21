import LoginPage from '../pages/LoginPage';
import ProjectPage from '../pages/ProjectPage';

describe('Create AI Survey Project', () => {

    beforeEach(() => {
        LoginPage.login();
    });

    it('Create AI Survey Project Successfully', () => {

        const projectDescription =
            'Evaluation Of Abdul Qayum Proposal For Remote Startup Opportunity';

        ProjectPage.createProject(projectDescription);

       // ProjectPage.searchProject(projectDescription);

        ProjectPage.verifyProjectCreated(projectDescription);


        ProjectPage.publishProject();
    });

});