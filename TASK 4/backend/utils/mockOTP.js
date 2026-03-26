// Mock OTP generator (replace with Twilio/SMS service in production)
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000);
};

module.exports = { generateOTP };
