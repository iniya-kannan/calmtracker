import twilio from 'twilio';

const { AccessToken } = twilio.jwt;
const { VideoGrant } = AccessToken;

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const apiKeySid = process.env.TWILIO_API_KEY_SID;
const apiKeySecret = process.env.TWILIO_API_KEY_SECRET;

if (!accountSid || !apiKeySid || !apiKeySecret) {
  console.warn('Twilio environment variables are not fully set. Video service will not be available.');
}

export class VideoService {
  static generateToken(identity: string, roomName: string): string {
    if (!accountSid || !apiKeySid || !apiKeySecret) {
      throw new Error('Twilio credentials are not configured on the server.');
    }

    const token = new AccessToken(accountSid, apiKeySid, apiKeySecret, {
      identity: identity,
    });

    const videoGrant = new VideoGrant({
      room: roomName,
    });

    token.addGrant(videoGrant);

    return token.toJwt();
  }
}
