import {
  Box,
  Button,
  Field,
  HStack,
  Input,
  NativeSelect,
  Text,
  VStack,
} from '@chakra-ui/react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormField } from '../../components/ui/FormField';
import { orderFormSchema, type OrderFormValues } from './schemas';

interface OrderFormProps {
  defaultValues: OrderFormValues;
  submitLabel: string;
  isLoading?: boolean;
  errorMessage?: string | null;
  onSubmit: (values: OrderFormValues) => Promise<void>;
  onCancel: () => void;
}

const statusOptions = [
  { label: 'Pending', value: 'pending' },
  { label: 'Processing', value: 'processing' },
  { label: 'Shipped', value: 'shipped' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Cancelled', value: 'cancelled' },
];

export function OrderForm({
  defaultValues,
  submitLabel,
  isLoading,
  errorMessage,
  onSubmit,
  onCancel,
}: OrderFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderFormSchema),
    defaultValues,
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'items' });

  return (
    <Box as="form" onSubmit={handleSubmit(onSubmit)}>
      <VStack gap={4} align="stretch">
        <FormField
          label="Customer name"
          register={register('customerName')}
          error={errors.customerName}
        />
        <FormField
          label="Customer email"
          type="email"
          autoComplete="email"
          register={register('customerEmail')}
          error={errors.customerEmail}
        />
        <Field.Root invalid={!!errors.status}>
          <Field.Label>Status</Field.Label>
          <NativeSelect.Root>
            <NativeSelect.Field {...register('status')}>
              {statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </NativeSelect.Field>
          </NativeSelect.Root>
          {errors.status && (
            <Text color="red.500" fontSize="sm" mt={1}>
              {errors.status.message}
            </Text>
          )}
        </Field.Root>

        <Box>
          <HStack justify="space-between" mb={2}>
            <Text fontWeight="medium">Items</Text>
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={() => append({ name: '', quantity: 1, price: 0 })}
            >
              Add item
            </Button>
          </HStack>
          <VStack gap={3} align="stretch">
            {fields.map((field, index) => (
              <Box key={field.id} p={3} borderWidth="1px" borderColor="border" borderRadius="md">
                <HStack justify="space-between" mb={2}>
                  <Text fontSize="sm" fontWeight="medium">
                    Item {index + 1}
                  </Text>
                  {fields.length > 1 && (
                    <Button type="button" size="xs" variant="ghost" onClick={() => remove(index)}>
                      Remove
                    </Button>
                  )}
                </HStack>
                <VStack gap={2} align="stretch">
                  <Field.Root invalid={!!errors.items?.[index]?.name}>
                    <Field.Label>Product</Field.Label>
                    <Input {...register(`items.${index}.name`)} />
                  </Field.Root>
                  <HStack>
                    <Field.Root flex={1} invalid={!!errors.items?.[index]?.quantity}>
                      <Field.Label>Qty</Field.Label>
                      <Input type="number" min={1} {...register(`items.${index}.quantity`, { valueAsNumber: true })} />
                    </Field.Root>
                    <Field.Root flex={1} invalid={!!errors.items?.[index]?.price}>
                      <Field.Label>Price</Field.Label>
                      <Input type="number" min={0} step="0.01" {...register(`items.${index}.price`, { valueAsNumber: true })} />
                    </Field.Root>
                  </HStack>
                </VStack>
              </Box>
            ))}
          </VStack>
          {errors.items?.message && (
            <Text color="red.500" fontSize="sm" mt={1}>
              {errors.items.message}
            </Text>
          )}
        </Box>

        {errorMessage && (
          <Text color="red.500" fontSize="sm" role="alert">
            {errorMessage}
          </Text>
        )}

        <HStack justify="flex-end" pt={2}>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" colorPalette="blue" loading={isLoading}>
            {submitLabel}
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
}
