// Browser side of the site's forms: posts them to the endpoints in app/api/*,
// which send the emails. Throws an Error with a message fit to show.

const post = async (url, payload) => {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    /* not JSON: use the fallback message */
  }
  if (!res.ok || !data.ok) {
    const error = new Error(data.error || "Something went wrong. Please try again.");
    error.status = res.status;
    error.fields = data.errors;
    throw error;
  }
  return data;
};

export const sendContactMessage = ({ name, email, message, interest, token }) =>
  post("/api/contact", { name, email, message, interest, token });

export const subscribeToNewsletter = (email) => post("/api/newsletter", { email });
