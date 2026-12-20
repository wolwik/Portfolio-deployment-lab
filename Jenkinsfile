pipeline {
    agent any

    triggers {
        pollSCM('* * * * *')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm 
            } 
        }

        stage('Transfer Files'){
            steps {
                withCredentials([
                    sshUserPrivateKey(
                        credentialsId: 'deploy-vm2-key',
                        keyFileVariable: 'SSH_KEY',
                        usernameVariable: 'SSH_USER'
                    )
                ]) {
                    echo "Transferring files..."
                    echo "Target: $SSH_USER@192.168.56.101"
                    sh '''
                        rsync -avz --delete \
                            --exclude='.git' \
                            --exclude='node_modules' \
                            --exclude='.env*' \
                            -e "ssh -i $SSH_KEY -o IdentitiesOnly=yes" \
                            ./ $SSH_USER@192.168.56.101:/opt/portfolio-deployment-lab/
                        '''
                    echo "Transferring completed!"
                }
            }
        }

        stage('Deploy') {
            steps {
                withCredentials([
                    sshUserPrivateKey(
                        credentialsId: 'deploy-vm2-key',
                        keyFileVariable: 'SSH_KEY',
                        usernameVariable: 'SSH_USER'
                    )
                ]) {
                    echo "Connecting to deployment server..."
                    sh '''
                        ssh -T -i "$SSH_KEY" -o IdentitiesOnly=yes "$SSH_USER@192.168.56.101" << 'EOF'
set -e
cd /opt/portfolio-deployment-lab
echo "CONNECTED as: $(whoami)"
echo "Starting deployment..."
docker compose up -d --build
docker ps
echo "Deployment completed!"
EOF
                    '''
                    //echo "Deployment completed!"
                }
            }
        }
    }

    post {
        success {
            echo 'Deployment successful!'
        }

        failure {
            echo 'Pipeline failed!'
        }
    }
}
