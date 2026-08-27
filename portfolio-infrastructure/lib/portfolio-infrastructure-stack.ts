import { GitHubSourceCodeProvider } from '@aws-cdk/aws-amplify-alpha';
import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as amplify from '@aws-cdk/aws-amplify-alpha';
import * as codebuild from 'aws-cdk-lib/aws-codebuild';

export class PortfolioInfrastructureStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // amplify application
    const amplifyApp = new amplify.App(this, 'PortfolioAmplifyApp', {
      appName: 'PortfolioApp',
      // connect to my github repo 
      sourceCodeProvider: new GitHubSourceCodeProvider({
        owner: 'ashraaq',
        repository: 'amplify-project',
        oauthToken: cdk.SecretValue.secretsManager('amplify-token'),
      }),

      //build specificstion 
      buildSpec: codebuild.BuildSpec.fromObjectToYaml({
        version: '1.0',
        frontend: {
          phases:{
            preBuild:{
              commands:[
                'echo "starting this build"',
                'cd portfolio',
                'npm install'
              ],
            },
            build: {
              commands: [
                'echo"building our nextjs app..."',
                'npm run build-and-export',
                'echo "build is completed"'
              ],
            },
          },
          artifacts: {
            baseDirectory: 'portfolio/out',
            files: ['**/*'],
          },
          cache: {
            paths: [
              'node/modules/**/*',
              '.next/cache/**/*'
            ]
          }
        }
      })
    });
    const mainBranch = amplifyApp.addBranch('main',{
      autoBuild: true
    })
  }
}
