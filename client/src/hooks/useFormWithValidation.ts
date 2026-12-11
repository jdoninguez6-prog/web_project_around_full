import { useState, type ChangeEvent } from "react";

type FormValues = Record<string, string>;

// Sprint 7 style validation: the browser checks each field (required,
// minLength, type="email", type="url"...) and we show its message.
export function useFormWithValidation<T extends FormValues>(
  initialValues: T,
  initiallyValid = false,
) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [isValid, setIsValid] = useState<boolean>(initiallyValid);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value, validationMessage, form } = event.target;

    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: validationMessage }));
    setIsValid(form ? form.checkValidity() : false);
  };

  return { values, errors, isValid, handleChange };
}
