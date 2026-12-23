import { sendContactMessage } from "../../../../../utils/email/formApi";
import {
  EMAIL_REGEX,
  NAME_REGEX,
  MIN_MESSAGE_LENGTH,
} from "../../../../../utils/email/formRules";

// The same rules the server checks (utils/email/formRules.js)
export { EMAIL_REGEX, NAME_REGEX, MIN_MESSAGE_LENGTH };

// 🔒 Local limit config
export const LIMIT_PER_DAY = 10;
export const STORAGE_KEY = "contact_form_daily_limit";

// 🔹 Validate form fields
export const validateForm = (formData) => {
  const errors = {};

  if (!formData.padding.trim()) {
    errors.padding = "Email is required";
  } else if (!EMAIL_REGEX.test(formData.padding)) {
    errors.padding = "Please enter a valid email address";
  }

  if (!formData.name.trim()) {
    errors.name = "Name is required";
  } else if (!NAME_REGEX.test(formData.name)) {
    errors.name = "Please enter a valid name";
  }

  if (!formData.message.trim()) {
    errors.message = "Message is required";
  } else if (formData.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = `Message must be at least ${MIN_MESSAGE_LENGTH} characters`;
  }

  return errors;
};

// 🔹 Check daily limit
export const checkDailyLimit = () => {
  const today = new Date().toDateString();
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

  if (stored.date !== today) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ date: today, count: 0 }),
    );
    return true;
  }

  return stored.count < LIMIT_PER_DAY;
};

export const increaseDailyCount = () => {
  const today = new Date().toDateString();
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  const newCount = stored.date === today ? (stored.count || 0) + 1 : 1;
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ date: today, count: newCount }),
  );
};

// 🔹 Send the message: app/api/contact emails the team through Google SMTP
// and sends the visitor an automatic reply
export const sendEmail = async (formData, selectedInterest, captchaToken) => {
  return sendContactMessage({
    name: formData.name,
    email: formData.padding,
    message: formData.message,
    interest: selectedInterest,
    token: captchaToken,
  });
};
