export interface CheckoutFormValues {
  name: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

export interface CheckoutFormErrors {
  name?: string;
  phone?: string;
  email?: string;
  address?: string;
}

export function validateCheckoutForm(
  values: CheckoutFormValues,
): CheckoutFormErrors {
  const errors: CheckoutFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  const normalizedPhone = values.phone.replace(/\s+/g, "");
  if (!/^07\d{8}$/.test(normalizedPhone)) {
    errors.phone =
      "Enter a valid 10-digit Sri Lankan phone number (e.g. 0771234567).";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.address.trim().length < 5) {
    errors.address = "Please enter your complete delivery address.";
  }

  return errors;
}
