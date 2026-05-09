/* eslint-disable @typescript-eslint/no-explicit-any */
const geminiFields = [
  {
    name: "useOutputFromPreviousNode",
    label: "Use Output from Previous Node",
    type: "toggle",
    required: false,
    defaultValue: false,
    description: "Use the previous node's output as the prompt (useful for processing emails, webhooks, etc.)",
    autoPopulateField: "prompt",
    autoPopulateTemplate: "{{previousNode.content}}"
  },
  {
    name: "prompt",
    label: "Prompt",
    type: "textarea",
    required: true,
    placeholder: "Enter your prompt... Or use {{previousNode.content}} to reference previous output",
    description: "The prompt for Gemini. Supports dynamic templates like {{previousNode.content}} or {{previousNode.data}}"
  },
  {
    name: "model",
    label: "Model",
    type: "select",
    required: true,
    options: [
      "gemini-2.5-flash",
      "gemini-2.5-pro",
      "gemini-3-flash-preview"
    ],
  }
];

export const actionSchemas: Record<string, any> = {
  EchoNodeType: {
    fields: [
      {
        name: "message",
        label: "Message",
        type: "text",
        required: false,
        placeholder: "Hello from nEn! 👋",
        description: "A custom message to include in the output. Leave blank to use the default.",
      },
      {
        name: "label",
        label: "Label",
        type: "text",
        required: false,
        placeholder: "Echo",
        description: "A label to identify this node's output.",
      },
    ],
  },

  WhatsApp: {
    fields: [
      {
        name: "useOutputFromPreviousNode",
        label: "Use Output from Previous Node",
        type: "toggle",
        required: false,
        defaultValue: false,
        description: "Use the previous node's output as the message body",
        autoPopulateField: "message",
        autoPopulateTemplate: "{{previousNode.content}}"
      },
      {
        name: "to",
        label: "To (Phone Number)",
        type: "text",
        required: true,
        placeholder: "+919876543210",
        description: "Recipient phone number with country code (e.g. +91 for India). Must have WhatsApp."
      },
      {
        name: "message",
        label: "Message",
        type: "textarea",
        required: true,
        placeholder: "Hello from nEn! 🚀\nOr use {{previousNode.content}} for dynamic data",
        description: "The message to send via WhatsApp. Supports dynamic templates like {{previousNode.content}}"
      }
    ]
  },

  WhatsAppNodeType: {
    fields: [
      {
        name: "useOutputFromPreviousNode",
        label: "Use Output from Previous Node",
        type: "toggle",
        required: false,
        defaultValue: false,
        description: "Use the previous node's output as the message body",
        autoPopulateField: "message",
        autoPopulateTemplate: "{{previousNode.content}}"
      },
      {
        name: "to",
        label: "To (Phone Number)",
        type: "text",
        required: true,
        placeholder: "+919876543210",
        description: "Recipient phone number with country code (e.g. +91 for India). Must have WhatsApp."
      },
      {
        name: "message",
        label: "Message",
        type: "textarea",
        required: true,
        placeholder: "Hello from nEn! 🚀\nOr use {{previousNode.content}} for dynamic data",
        description: "The message to send via WhatsApp. Supports dynamic templates like {{previousNode.content}}"
      }
    ]
  },

  Telegram: {
    fields: [
      {
        name: "useOutputFromPreviousNode",
        label: "Use Output from Previous Node",
        type: "toggle",
        required: false,
        defaultValue: false,
        description: "Automatically use the output from the previous node as the message content",
        autoPopulateField: "message",
        autoPopulateTemplate: "{{previousNode.content}}"
      },
      {
        name: "chatId",
        label: "Chat ID",
        type: "text",
        required: true,
        placeholder: "Enter chat ID (e.g., 123456789) or username (e.g., @username or username)",
        description: "Numeric chat ID or username (@ is optional, will be added automatically)"
      },
      {
        name: "message",
        label: "Message",
        type: "textarea",
        required: true,
        placeholder: "Enter your message here... Or use {{previousNode.content}} for dynamic data",
        description: "The message content to send. Supports dynamic templates like {{previousNode.content}}"
      },
      {
        name: "parseMode",
        label: "Parse Mode",
        type: "select",
        required: false,
        options: ["None", "HTML", "Markdown", "MarkdownV2"],
        placeholder: "Select parse mode (optional)",
        description: "Format for the message text. None = plain text, HTML/Markdown for rich formatting"
      }
    ]
  },
  GmailTrigger: {
    fields: []
  },

  OpenAi: {
    fields: [
      {
        name: "useOutputFromPreviousNode",
        label: "Use Output from Previous Node",
        type: "toggle",
        required: false,
        defaultValue: false,
        description: "Use the previous node's output as the prompt (useful for processing emails, webhooks, etc.)",
        autoPopulateField: "prompt",
        autoPopulateTemplate: "{{previousNode.content}}"
      },
      {
        name: "prompt",
        label: "Prompt",
        type: "textarea",
        required: true,
        placeholder: "Enter your prompt... Or use {{previousNode.content}} to reference previous output",
        description: "The prompt for the AI. Supports dynamic templates like {{previousNode.content}} or {{previousNode.data.body}}"
      },
      {
        name: "model",
        label: "Model",
        type: "select",
        required: true,
        options: ["gpt-5-mini", "gpt-5", "gpt-5.1"],
      }
    ]
  },

  OpenRouter: {
    fields: [
      {
        name: "useOutputFromPreviousNode",
        label: "Use Output from Previous Node",
        type: "toggle",
        required: false,
        defaultValue: false,
        description: "Use the previous node's output as the prompt (useful for processing emails, webhooks, etc.)",
        autoPopulateField: "prompt",
        autoPopulateTemplate: "{{previousNode.content}}"
      },
      {
        name: "prompt",
        label: "Prompt",
        type: "textarea",
        required: true,
        placeholder: "Enter your prompt... Or use {{previousNode.content}} to reference previous output",
        description: "The prompt for the AI. Supports dynamic templates like {{previousNode.content}} or {{previousNode.data}}"
      },
      {
        name: "model",
        label: "Model",
        type: "select",
        required: true,
        options: [
          "openai/gpt-5-mini",
          "openai/gpt-5",
          "openai/gpt-3.5-turbo",
          "anthropic/claude-4.5-opus",
          "anthropic/claude-4-sonnet",
          "anthropic/claude-4.5-haiku",
          "google/gemini-3",
        ],
      }
    ]
  },

  Gemini: {
    fields: geminiFields
  },

  geminiNodeType: {
    fields: geminiFields
  },

  WebHookNodeType: {
    fields: [
      {
        name: "url",
        label: "Webhook URL",
        type: "text",
        required: true,
        placeholder: "https://api.example.com/webhook"
      },
      {
        name: "method",
        label: "HTTP Method",
        type: "select",
        required: true,
        options: ["GET", "POST", "PUT", "DELETE", "PATCH"]
      },
      {
        name: "headers",
        label: "Headers (JSON)",
        type: "textarea",
        required: false,
        placeholder: '{"Content-Type": "application/json"}'
      },
      {
        name: "body",
        label: "Request Body",
        type: "textarea",
        required: false,
        placeholder: "Request payload"
      }
    ]
  },

  Resend: {
    fields: [
      {
        name: "useOutputFromPreviousNode",
        label: "Use Output from Previous Node",
        type: "toggle",
        required: false,
        defaultValue: false,
        description: "Automatically use the output from the previous node as the email content",
        autoPopulateField: "html",
        autoPopulateTemplate: "<p>{{previousNode.content}}</p>"
      },
      {
        name: "from",
        label: "From",
        type: "text",
        required: true,
        placeholder: "sender@yourdomain.com",
        description: "Sender email address (must be from a verified domain in Resend). Example: noreply@yourdomain.com"
      },
      {
        name: "to",
        label: "To",
        type: "text",
        required: true,
        placeholder: "recipient@example.com",
        description: "Recipient email address(es). Use comma-separated for multiple recipients"
      },
      {
        name: "subject",
        label: "Subject",
        type: "text",
        required: true,
        placeholder: "Your email subject... Or use {{previousNode.subject}} for email threads",
        description: "Email subject line. Supports templates like Re: {{previousNode.subject}}"
      },
      {
        name: "html",
        label: "HTML Content",
        type: "textarea",
        required: true,
        placeholder: "<h1>Hello</h1><p>Your email content here...</p> Or use {{previousNode.content}}",
        description: "Email body in HTML format. Supports dynamic templates like <p>{{previousNode.content}}</p>"
      },
      {
        name: "text",
        label: "Plain Text (Optional)",
        type: "textarea",
        required: false,
        placeholder: "Plain text version of your email...",
        description: "Plain text fallback for email clients that don't support HTML"
      },
      {
        name: "replyTo",
        label: "Reply To (Optional)",
        type: "text",
        required: false,
        placeholder: "replyto@example.com",
        description: "Email address for replies"
      }
    ]
  }
};
