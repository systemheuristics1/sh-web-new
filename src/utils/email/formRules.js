// Rules for the site's forms, shared by the browser (quick feedback) and the
// server (the check that counts, in app/api/*).

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const NAME_REGEX = /^[a-zA-Z\s.'-]{2,50}$/;
export const MIN_MESSAGE_LENGTH = 3;
export const MAX_MESSAGE_LENGTH = 5000;
export const MAX_EMAIL_LENGTH = 254;
export const MAX_INTEREST_LENGTH = 80;

const text = (value) => (typeof value === "string" ? value.trim() : "");

export const isEmail = (value) => {
  const email = text(value);
  return email.length <= MAX_EMAIL_LENGTH && EMAIL_REGEX.test(email);
};

/** Contact form fields, cleaned, plus any errors (empty when valid) */
export const checkContact = (data = {}) => {
  const fields = {
    name: text(data.name),
    email: text(data.email),
    message: text(data.message),
    interest: text(data.interest).slice(0, MAX_INTEREST_LENGTH),
  };
  const errors = {};

  if (!fields.name) errors.name = "Name is required";
  else if (!NAME_REGEX.test(fields.name)) errors.name = "Please enter a valid name";

  if (!fields.email) errors.email = "Email is required";
  else if (!isEmail(fields.email)) errors.email = "Please enter a valid email address";

  if (!fields.message) errors.message = "Message is required";
  else if (fields.message.length < MIN_MESSAGE_LENGTH)
    errors.message = `Message must be at least ${MIN_MESSAGE_LENGTH} characters`;
  else if (fields.message.length > MAX_MESSAGE_LENGTH)
    errors.message = `Message must be under ${MAX_MESSAGE_LENGTH} characters`;

  return { fields, errors };
};
