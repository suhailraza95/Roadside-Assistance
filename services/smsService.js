const asyncHandler = require("express-async-handler");

class SmsService {
  constructor() {
    this.baseUrl = "https://www.fast2sms.com/dev/bulkV2";
    this.apiKey = process.env.FAST2SMS_API_KEY;
  }

  /**
   * Send OTP to a mobile number
   * @param {string} phone - Mobile number (without +91)
   * @returns {Promise<Object>}
   */
  sendOtp = asyncHandler(async (phone, otp) => {
    if (!phone) {
      throw new Error("Phone number is required");
    }

    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: this.apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        route: "q",
        message: `Your RSA verification code is ${otp}. It is valid for 10 minutes. Do not share this code with anyone.`,
        numbers: phone,
      }),
    });

    const data = await response.json();
     console.log("Fast2SMS:", data);

    if (!response.ok || data.return === false) {
   throw new Error(data.message || "Failed to send OTP");
  }

    return data;
  });
}

module.exports = new SmsService();


/*const smsService = require("../services/smsService");

await smsService.sendOtp(user.phone);*/