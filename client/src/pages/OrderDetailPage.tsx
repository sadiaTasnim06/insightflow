import {
  Box,
  Button,
  Card,
  Drawer,
  HStack,
  Table,
  Text,
  VStack,
} from '@chakra-ui/react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { LoadingState } from '../components/ui/LoadingState';
import { ErrorState } from '../components/ui/ErrorState';
import { useDeleteOrderMutation, useGetOrderQuery } from '../features/orders/ordersApi';
import { EditOrderDrawer } from '../features/orders/EditOrderDrawer';
import { DeleteOrderDialog } from '../features/orders/DeleteOrderDialog';
import { OrderMeta, OrderStatusBadge, formatAmount, formatOrderDate } from '../features/orders/OrderStatusBadge';

export function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { data: order, isLoading, isError, refetch } = useGetOrderQuery(id!, { skip: !id });
  const [deleteOrder, { isLoading: isDeleting }] = useDeleteOrderMutation();
  const [editOpen, setEditOpen] = useState(searchParams.get('edit') === 'true');
  const [deleteOpen, setDeleteOpen] = useState(searchParams.get('delete') === 'true');

  const closeDrawer = () => navigate('/orders');

  const handleDelete = async () => {
    if (!order) return;
    try {
      await deleteOrder(order.id).unwrap();
      navigate('/orders');
    } catch {
      // dialog stays open
    }
  };

  if (isLoading) return <LoadingState message="Loading order..." />;

  if (isError || !order) {
    return <ErrorState message="Order not found." onRetry={refetch} />;
  }

  return (
    <>
      <Drawer.Root open onOpenChange={(e) => !e.open && closeDrawer()} placement="end" size="md">
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header borderBottomWidth="1px">
              <VStack align="flex-start" gap={1}>
                <Drawer.Title>{order.orderNumber}</Drawer.Title>
                <OrderStatusBadge status={order.status} />
              </VStack>
              <Drawer.CloseTrigger />
            </Drawer.Header>
            <Drawer.Body py={6}>
              <Box
                display="grid"
                gridTemplateColumns={{ base: '1fr', sm: '1fr 1fr' }}
                gap={4}
                mb={6}
              >
                <OrderMeta label="Customer" value={order.customerName} />
                <OrderMeta label="Email" value={order.customerEmail} />
                <OrderMeta label="Date" value={formatOrderDate(order.createdAt)} />
                <OrderMeta label="Total" value={formatAmount(order.amount)} />
              </Box>

              <Text fontWeight="semibold" mb={3}>
                Items
              </Text>
              <Card.Root>
                <Card.Body p={0}>
                  <Table.Root size="sm">
                    <Table.Header>
                      <Table.Row>
                        <Table.ColumnHeader scope="col">Product</Table.ColumnHeader>
                        <Table.ColumnHeader scope="col">Qty</Table.ColumnHeader>
                        <Table.ColumnHeader scope="col">Price</Table.ColumnHeader>
                      </Table.Row>
                    </Table.Header>
                    <Table.Body>
                      {order.items.map((item, index) => (
                        <Table.Row key={`${item.name}-${index}`}>
                          <Table.Cell>{item.name}</Table.Cell>
                          <Table.Cell>{item.quantity}</Table.Cell>
                          <Table.Cell>{formatAmount(item.price)}</Table.Cell>
                        </Table.Row>
                      ))}
                    </Table.Body>
                  </Table.Root>
                </Card.Body>
              </Card.Root>
            </Drawer.Body>
            <Drawer.Footer borderTopWidth="1px">
              <HStack width="100%" justify="space-between">
                <Button colorPalette="red" variant="outline" onClick={() => setDeleteOpen(true)}>
                  Delete
                </Button>
                <HStack>
                  <Button variant="outline" onClick={() => setEditOpen(true)}>
                    Edit
                  </Button>
                  <Button variant="outline" onClick={closeDrawer}>
                    Close
                  </Button>
                </HStack>
              </HStack>
            </Drawer.Footer>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>

      <EditOrderDrawer order={order} open={editOpen} onClose={() => setEditOpen(false)} />
      <DeleteOrderDialog
        open={deleteOpen}
        orderNumber={order.orderNumber}
        isLoading={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
}
