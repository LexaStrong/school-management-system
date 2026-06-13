import axios from 'axios';

// This simulates an integration with a service like Arkesel or Hubtel in Ghana
const SMS_API_KEY = process.env.SMS_API_KEY || 'dummy_api_key';
const SENDER_ID = 'EduManager';

export const sendSMS = async (to: string, message: string) => {
  if (process.env.NODE_ENV !== 'production') {
    console.log(`[SMS MOCK] To: ${to} | Message: ${message}`);
    return { success: true, mock: true };
  }

  try {
    // Example using a generic SMS gateway format
    const response = await axios.post('https://api.sms-gateway.com/v2/sms/send', {
      sender: SENDER_ID,
      message: message,
      recipients: [to]
    }, {
      headers: {
        'api-key': SMS_API_KEY,
        'Content-Type': 'application/json'
      }
    });

    return { success: true, data: response.data };
  } catch (error) {
    console.error('Failed to send SMS:', error);
    throw new Error('Failed to send SMS notification');
  }
};
