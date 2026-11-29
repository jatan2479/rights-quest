import { AWS_CONFIG } from '../config/awsConfig';

/**
 * Service Layer: Communicates with AWS Lambda or falls back to local mock
 * Designed for Techfest Campus to Cloud AWS Hackathon
 */
class AwsBackendService {
  constructor() {
    this.storageKey = 'rights_quest_anonymous_session';
  }

  /**
   * Analyze situation via AWS Bedrock Lambda or local analyzer fallback
   */
  async analyzeSituation(situationText, categoryId) {
    if (AWS_CONFIG.isLiveAwsEnabled) {
      try {
        const response = await fetch(`${AWS_CONFIG.lambdaEndpoint}${AWS_CONFIG.endpoints.analyzeSituation}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'ANALYZE_SITUATION',
            situationText,
            categoryId
          })
        });
        const data = await response.json();
        if (data && (data.analysis || data.domain)) {
          return data.analysis || data;
        }
      } catch (err) {
        console.warn('[AWS Service] Live analyze failed, using client analyzer:', err);
      }
    }
    return null;
  }

  /**
   * Save user session progress anonymously
   */
  async saveUserProgress(sessionData) {
    if (AWS_CONFIG.isLiveAwsEnabled) {
      try {
        const response = await fetch(`${AWS_CONFIG.lambdaEndpoint}${AWS_CONFIG.endpoints.saveProgress}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            table: AWS_CONFIG.dynamoDbTable,
            payload: sessionData
          })
        });
        return await response.json();
      } catch (err) {
        console.warn('[AWS Service] Live call failed, using local storage fallback:', err);
      }
    }

    // Local Mock implementation mimicking AWS DynamoDB write
    return new Promise((resolve) => {
      setTimeout(() => {
        const existing = this.getLocalSession();
        const updated = {
          ...existing,
          ...sessionData,
          lastUpdated: new Date().toISOString()
        };
        localStorage.setItem(this.storageKey, JSON.stringify(updated));
        resolve({
          statusCode: 200,
          source: 'LocalMock-DynamoDB',
          message: 'Session progress synchronized successfully (Anonymous)',
          data: updated
        });
      }, 400); // Realistic 400ms server latency
    });
  }

  /**
   * Retrieve anonymous session
   */
  async getAnonymousSession() {
    if (AWS_CONFIG.isLiveAwsEnabled) {
      try {
        const response = await fetch(`${AWS_CONFIG.lambdaEndpoint}${AWS_CONFIG.endpoints.getProgress}`);
        return await response.json();
      } catch (err) {
        console.warn('[AWS Service] Fallback to local storage:', err);
      }
    }

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          statusCode: 200,
          source: 'LocalMock-DynamoDB',
          data: this.getLocalSession()
        });
      }, 250);
    });
  }

  /**
   * Helper to read localStorage
   */
  getLocalSession() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : { sessionId: 'anon_' + Math.random().toString(36).substring(2, 9), stage: 1 };
    } catch {
      return { sessionId: 'anon_default', stage: 1 };
    }
  }

  /**
   * Clear session data
   */
  clearSession() {
    localStorage.removeItem(this.storageKey);
  }
}

export const awsBackendService = new AwsBackendService();
export default awsBackendService;
