import { Field, Input, Text } from '@chakra-ui/react';
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form';

interface FormFieldProps {
  label: string;
  error?: FieldError;
  register: UseFormRegisterReturn;
  type?: string;
  autoComplete?: string;
}

export function FormField({ label, error, register, type = 'text', autoComplete }: FormFieldProps) {
  return (
    <Field.Root invalid={!!error}>
      <Field.Label>{label}</Field.Label>
      <Input type={type} autoComplete={autoComplete} {...register} />
      {error && (
        <Text color="red.500" fontSize="sm" mt={1} role="alert">
          {error.message}
        </Text>
      )}
    </Field.Root>
  );
}
