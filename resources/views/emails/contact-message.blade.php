<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>New Portfolio Message</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e293b; background-color: #f8fafc; padding: 24px;">
    <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; padding: 24px; border: 1px solid #e2e8f0;">
        <h2 style="margin-top: 0; color: #0f766e;">New Contact Message from Your Portfolio</h2>
        <p><strong>Name:</strong> {{ $contactMessage->name }}</p>
        <p><strong>Email:</strong> <a href="mailto:{{ $contactMessage->email }}">{{ $contactMessage->email }}</a></p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;">
        <p style="margin-bottom: 8px;"><strong>Message:</strong></p>
        <div style="white-space: pre-wrap; background: #f1f5f9; padding: 14px; border-radius: 8px;">{{ $contactMessage->message }}</div>
        <p style="font-size: 12px; color: #64748b; margin-top: 20px;">
            Received at {{ $contactMessage->created_at?->toDateTimeString() }} — Reply directly to this email to respond to {{ $contactMessage->name }}.
        </p>
    </div>
</body>
</html>
