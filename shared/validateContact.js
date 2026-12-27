/** Shared by the browser form and the /api/contact function, so both apply the same rules. */
export function validateContact(input = {}) {
  const v = {
    name: String(input.name ?? '').trim(),
    email: String(input.email ?? '').trim(),
    interest: String(input.interest ?? '').trim(),
    message: String(input.message ?? '').trim(),
  };
  const errors = {};
  if (v.name.length < 2) errors.name = 'Please enter your name.';
  else if (v.name.length > 100) errors.name = 'Please keep your name under 100 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email) || v.email.length > 200) errors.email = 'Please enter a valid email address.';
  if (v.interest.length > 100) errors.interest = 'Please choose an area of interest.';
  if (v.message.length < 10) errors.message = 'Please write a short message (at least 10 characters).';
  else if (v.message.length > 3000) errors.message = 'Please keep your message under 3,000 characters.';
  return { ok: Object.keys(errors).length === 0, errors, value: v, spam: Boolean(String(input.company_website ?? '').trim()) };
}
