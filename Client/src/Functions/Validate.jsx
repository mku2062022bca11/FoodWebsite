export default function validate(form, isSignup = false) {
  const errors = {};
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!form.username.trim()) {
    errors.username = "user name is required";
  }

  if (!form.email.trim()) {
    errors.email = "email is required";
  } else if (!regex.test(form.email)) {
    errors.email = "email address is invalid";
  }

  if (!form.password.trim()) {
    errors.password = "password is required";
  } else if (form.password.length < 8) {
    errors.password = "password must be at least 8 characters long";
  }

  if (isSignup) {
    if (!form.confirmPassword || !form.confirmPassword.trim()) {
      errors.confirmPassword = "confirm password is required";
    } else if (form.password !== form.confirmPassword) {
      errors.confirmPassword = "passwords do not match";
    }
  }

  return errors;
}
