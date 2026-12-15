// Check the form values and return a message when one needs fixing.
export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const validateField = (name, value) => {
  const text = value.trim();
  if (name === "username")
    return !text
      ? "Username is required."
      : text.length < 3 || text.length > 20
        ? "Use 3 to 20 characters."
        : "";
  if (name === "email")
    return !text
      ? "Email is required."
      : !emailPattern.test(text)
        ? "Enter a valid email address."
        : "";
  if (name === "password")
    return !value
      ? "Password is required."
      : value.length < 6
        ? "Use at least 6 characters."
        : "";
  if (name === "fullName")
    return !text
      ? "Full name is required."
      : text.length < 2
        ? "Use at least 2 characters."
        : "";
  return "";
};
