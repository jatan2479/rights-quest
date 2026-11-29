/**
 * AWS BACKEND CONFIGURATION
 * -------------------------------------------------------------
 * Techfest "Campus to Cloud" AWS Hackathon Integration
 * 
 * To connect your live AWS Backend:
 * 1. Deploy your AWS Lambda function and copy its Function URL or API Gateway endpoint.
 * 2. Set 'isLiveAwsEnabled' to true.
 * 3. Replace the lambdaEndpoint and dynamoDbTable names below.
 * -------------------------------------------------------------
 */

export const AWS_CONFIG = {
  // Set to true once your AWS Lambda / API Gateway is deployed
  isLiveAwsEnabled: false,

  // AWS Region (e.g., ap-south-1 for Mumbai, which is ideal for IIT Bombay Techfest)
  region: "ap-south-1",

  // AWS Lambda endpoint or API Gateway base URL
  lambdaEndpoint: "https://your-api-id.lambda-url.ap-south-1.on.aws",

  // DynamoDB table name for storing anonymous progress & complaint drafts
  dynamoDbTable: "RightsQuest_AnonymousSessions",

  // AWS Cognito User Pool (Optional - disabled for hackathon zero-barrier entry)
  cognitoPoolId: "",

  // S3 / Amplify Hosting bucket (if applicable)
  s3Bucket: "rights-quest-assets",

  // Endpoints for specific actions
  endpoints: {
    analyzeSituation: "/situation/analyze",
    saveProgress: "/progress/save",
    getProgress: "/progress/get",
    generateComplaintTemplate: "/complaint/generate",
    submitAnonymousFeedback: "/feedback/submit",
    healthCheck: "/health"
  }
};

export default AWS_CONFIG;
