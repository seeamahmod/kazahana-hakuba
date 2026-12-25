import { useRef, useState, type FormEvent } from "react";

/** Small form helper: values, errors, focus on the first wrong field, and a done state. */
export function useForm<T extends Record<string, string>>(initial: T, check: (v: T) => Partial<Record<keyof T, string>>) {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [done, setDone] = useState(false);

  const field = (name: keyof T) => ({
    value: values[name] as string,
    error: errors[name],
    onChange: (value: string) => {
      setValues((v) => ({ ...v, [name]: value }));
      if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
    },
  });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = check(values);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setDone(true);
  };
  const reset = () => {
    setValues(initial);
    setErrors({});
    setDone(false);
  };
  return { form, values, setValues, field, submit, done, reset };
}
