import { Button, Dialog, Text } from '@chakra-ui/react';

interface DeleteOrderDialogProps {
  open: boolean;
  orderNumber: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteOrderDialog({
  open,
  orderNumber,
  isLoading,
  onConfirm,
  onCancel,
}: DeleteOrderDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(e) => !e.open && onCancel()} role="alertdialog">
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Delete order</Dialog.Title>
          </Dialog.Header>
          <Dialog.Body>
            <Text>
              Delete order <strong>{orderNumber}</strong>? This cannot be undone.
            </Text>
          </Dialog.Body>
          <Dialog.Footer>
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button colorPalette="red" loading={isLoading} onClick={onConfirm}>
              Delete
            </Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  );
}
