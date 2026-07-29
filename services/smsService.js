class SmsService {
  constructor() {
    this.baseUrl =
      "https://www.fast2sms.com/dev/bulkV2";

    this.apiKey =
      process.env.FAST2SMS_API_KEY;
  }

  /**
   * Generic SMS sending method
   */
  async sendMessage(phone, message) {
    if (!phone) {
      throw new Error(
        "Phone number is required"
      );
    }

    if (!message) {
      throw new Error(
        "SMS message is required"
      );
    }

    if (!this.apiKey) {
      throw new Error(
        "FAST2SMS_API_KEY is missing"
      );
    }

    const response = await fetch(
      this.baseUrl,
      {
        method: "POST",

        headers: {
          accept: "application/json",
          authorization: this.apiKey,
          "content-type":
            "application/json",
        },

        body: JSON.stringify({
          route: "q",
          message,
          numbers: phone.toString(),
        }),
      }
    );

    const data = await response.json();

    console.log("Fast2SMS:", data);

    if (
      !response.ok ||
      data.return === false
    ) {
      throw new Error(
        data.message ||
          "Failed to send SMS"
      );
    }

    return data;
  }

  /**
   * Send OTP
   */
  async sendOtp(phone, otp) {
    const message =
      `Your RSA verification code is ${otp}. ` +
      `It is valid for 10 minutes. ` +
      `Do not share this code with anyone.`;

    return this.sendMessage(
      phone,
      message
    );
  }

  /**
   * Notify customer after rescue employee assignment
   */
  async sendRescueAssignedSms(
    phone,
    rescueEmployeeName,
    rescueEmployeePhone,
    ticketNumber
  ) {
    if (!rescueEmployeeName) {
      throw new Error(
        "Rescue employee name is required"
      );
    }

    if (!rescueEmployeePhone) {
      throw new Error(
        "Rescue employee phone number is required"
      );
    }

    const message =
      `Your rescue request ${ticketNumber} ` +
      `has been assigned to ${rescueEmployeeName}. ` +
      `You can contact the rescue employee at ` +
      `${rescueEmployeePhone}.`;

    return this.sendMessage(
      phone,
      message
    );
  }
}

module.exports = new SmsService();