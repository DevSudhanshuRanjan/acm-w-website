// EmailJS Configuration
// To set up EmailJS:
// 1. Go to https://www.emailjs.com/
// 2. Create a free account
// 3. Create a new service (Gmail, Outlook, etc.)
// 4. Create a new email template
// 5. Get your Service ID, Template ID, and Public Key
// 6. Replace the values below with your actual credentials
// 7. For production, use environment variables (see .env.example)

export const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'your_service_id',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'your_template_id',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key',
  targetEmail: import.meta.env.VITE_TARGET_EMAIL || 'info.upesacm@gmail.com',
  
  // Email template should include these variables:
  // {{from_name}} - sender's name
  // {{from_email}} - sender's email
  // {{message}} - message content
  // {{to_email}} - recipient email (info.upesacm@gmail.com)
  // {{reply_to}} - reply-to email
};

// Example EmailJS template:
/*
Subject: New Contact Form Submission from {{from_name}}

Hello ACM Team,

You have received a new message from your website contact form:

From: {{from_name}} ({{from_email}})
Message: {{message}}

Please reply to: {{reply_to}}

Best regards,
Website Contact Form
*/
