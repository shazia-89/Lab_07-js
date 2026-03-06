import { NotificationFactory } from "./NotificationFactory";

function sendNotification(type, options, message) {
    try {
        const notification = NotificationFactory.create(type, options);

        return notification.send(message);
    } catch(error) {
        console.error("Failed to send notification:", error.message);

        return { susccess: false };
    }
}

sendNotification(
    "email",
    { to:"user@example.com", subject:"Hello"},
    "Welcome!"
);

sendNotification(
    "sms",
    { to:"+1234567890"},
    "Your code is 123456"
);

sendNotification(
    "Push",
    { deviceToken:"abc123", title:"Alert"},
    "You have a message"
);