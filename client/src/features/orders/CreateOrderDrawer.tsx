import { Drawer } from '@chakra-ui/react';
import { useState } from 'react';
import { useCreateOrderMutation } from './ordersApi';
import { OrderForm } from './OrderForm';
import { defaultOrderFormValues } from './schemas';

interface CreateOrderDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CreateOrderDrawer({ open, onClose }: CreateOrderDrawerProps) {
  const [createOrder, { isLoading }] = useCreateOrderMutation();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (values: typeof defaultOrderFormValues) => {
    setErrorMessage(null);
    try {
      await createOrder(values).unwrap();
      onClose();
    } catch {
      setErrorMessage('Could not create order. Please try again.');
    }
  };

  return (
    <Drawer.Root open={open} onOpenChange={(e) => !e.open && onClose()} placement="end" size="md">
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content>
          <Drawer.Header borderBottomWidth="1px">
            <Drawer.Title>Create order</Drawer.Title>
            <Drawer.CloseTrigger />
          </Drawer.Header>
          <Drawer.Body py={6}>
            <OrderForm
              defaultValues={defaultOrderFormValues}
              submitLabel="Create order"
              isLoading={isLoading}
              errorMessage={errorMessage}
              onSubmit={handleSubmit}
              onCancel={onClose}
            />
          </Drawer.Body>
        </Drawer.Content>
      </Drawer.Positioner>
    </Drawer.Root>
  );
}
