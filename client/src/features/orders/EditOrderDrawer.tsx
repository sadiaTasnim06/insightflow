import { Drawer } from '@chakra-ui/react';
import { useState } from 'react';
import type { OrderDetail } from '../../types';
import { useUpdateOrderMutation } from './ordersApi';
import { OrderForm } from './OrderForm';
import type { OrderFormValues } from './schemas';

interface EditOrderDrawerProps {
  order: OrderDetail;
  open: boolean;
  onClose: () => void;
}

export function EditOrderDrawer({ order, open, onClose }: EditOrderDrawerProps) {
  const [updateOrder, { isLoading }] = useUpdateOrderMutation();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const defaultValues: OrderFormValues = {
    customerName: order.customerName,
    customerEmail: order.customerEmail,
    status: order.status,
    items: order.items,
  };

  const handleSubmit = async (values: OrderFormValues) => {
    setErrorMessage(null);
    try {
      await updateOrder({ id: order.id, body: values }).unwrap();
      onClose();
    } catch {
      setErrorMessage('Could not update order. Please try again.');
    }
  };

  return (
    <Drawer.Root open={open} onOpenChange={(e) => !e.open && onClose()} placement="end" size="md">
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content>
          <Drawer.Header borderBottomWidth="1px">
            <Drawer.Title>Edit order</Drawer.Title>
            <Drawer.CloseTrigger />
          </Drawer.Header>
          <Drawer.Body py={6}>
            <OrderForm
              defaultValues={defaultValues}
              submitLabel="Save changes"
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
