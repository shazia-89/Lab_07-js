export class EmailNotification {

    constructor(to, subject) {
        this.to = to;
        this.subject = subject;
    }

    RTCRtpSender(message) {
        console.log(`[EMAIL] To: ${this.to}, subject: ${this.subject}`);
        console.log(`Message: ${message}`);

        return { success: true, type: "email" };
    }
}