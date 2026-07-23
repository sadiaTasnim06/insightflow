import {
  Box,
  Button,
  HStack,
  IconButton,
  Input,
  NativeSelect,
  Table,
  Text,
} from '@chakra-ui/react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEdit2, FiPlus, FiTrash2 } from 'react-icons/fi';
import { PageHeader } from '../components/ui/PageHeader';
import { LoadingState } from '../components/ui/LoadingState';
import { ErrorState } from '../components/ui/ErrorState';
import { EmptyState } from '../components/ui/EmptyState';
import { useDebounce } from '../hooks/useDebounce';
import { useGetOrdersQuery } from '../features/orders/ordersApi';
import { CreateOrderDrawer } from '../features/orders/CreateOrderDrawer';
import { OrderStatusBadge, formatAmount, formatOrderDate } from '../features/orders/OrderStatusBadge';
import type { OrderStatus } from '../types';

const statusOptions: { label: string; value: string }[] = [
  { label: 'All statuses', value: '' },
  { label: 'Pending', value: 'pending' },
  { label: 'Processing', value: 'processing' },
  { label: 'Shipped', value: 'shipped' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Cancelled', value: 'cancelled' },
];

export function OrdersPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [createOpen, setCreateOpen] = useState(false);

  const debouncedSearch = useDebounce(search);

  const queryParams = useMemo(
    () => ({
      page,
      limit: 10,
      search: debouncedSearch || undefined,
      status: status || undefined,
      sortBy,
      sortOrder,
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
    }),
    [page, debouncedSearch, status, sortBy, sortOrder, dateFrom, dateTo],
  );

  const { data, isLoading, isFetching, isError, refetch } = useGetOrdersQuery(queryParams);

  const toggleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
    setPage(1);
  };

  const sortIndicator = (column: string) => {
    if (sortBy !== column) return '';
    return sortOrder === 'asc' ? ' ↑' : ' ↓';
  };

  if (isLoading) return <LoadingState message="Loading orders..." />;

  if (isError) {
    return <ErrorState message="Could not load orders." onRetry={refetch} />;
  }

  const orders = data?.data ?? [];
  const pagination = data?.pagination;
  const hasFilters = search || status || dateFrom || dateTo;

  return (
    <Box>
      <PageHeader
        title="Orders"
        description="Create, search, and manage orders."
        actions={
          <Button colorPalette="blue" onClick={() => setCreateOpen(true)}>
            <FiPlus />
            Create order
          </Button>
        }
      />

      <Box
        display="grid"
        gridTemplateColumns={{ base: '1fr', md: '2fr 1fr 1fr 1fr' }}
        gap={3}
        mb={4}
      >
        <Input
          placeholder="Search order # or customer"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          aria-label="Search orders"
        />
        <NativeSelect.Root>
          <NativeSelect.Field
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by status"
          >
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </NativeSelect.Field>
        </NativeSelect.Root>
        <Input
          type="date"
          value={dateFrom}
          onChange={(e) => {
            setDateFrom(e.target.value);
            setPage(1);
          }}
          aria-label="From date"
        />
        <Input
          type="date"
          value={dateTo}
          onChange={(e) => {
            setDateTo(e.target.value);
            setPage(1);
          }}
          aria-label="To date"
        />
      </Box>

      {orders.length === 0 ? (
        <EmptyState
          title={hasFilters ? 'No orders found' : 'No orders yet'}
          description={
            hasFilters
              ? 'Try changing your search or filters.'
              : 'Create your first order to populate the dashboard.'
          }
        >
          {!hasFilters && (
            <Button colorPalette="blue" mt={2} onClick={() => setCreateOpen(true)}>
              Create order
            </Button>
          )}
        </EmptyState>
      ) : (
        <Box overflowX="auto" bg="bg" borderWidth="1px" borderColor="border" borderRadius="md">
          <Table.Root size="sm">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader scope="col">Order #</Table.ColumnHeader>
                <Table.ColumnHeader scope="col">Customer</Table.ColumnHeader>
                <Table.ColumnHeader scope="col">
                  <Button variant="ghost" size="xs" onClick={() => toggleSort('status')}>
                    Status{sortIndicator('status')}
                  </Button>
                </Table.ColumnHeader>
                <Table.ColumnHeader scope="col">
                  <Button variant="ghost" size="xs" onClick={() => toggleSort('amount')}>
                    Amount{sortIndicator('amount')}
                  </Button>
                </Table.ColumnHeader>
                <Table.ColumnHeader scope="col">
                  <Button variant="ghost" size="xs" onClick={() => toggleSort('createdAt')}>
                    Date{sortIndicator('createdAt')}
                  </Button>
                </Table.ColumnHeader>
                <Table.ColumnHeader scope="col">Actions</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {orders.map((order) => (
                <Table.Row key={order.id} _hover={{ bg: 'bg.subtle' }}>
                  <Table.Cell
                    fontWeight="medium"
                    cursor="pointer"
                    onClick={() => navigate(`/orders/${order.id}`)}
                  >
                    {order.orderNumber}
                  </Table.Cell>
                  <Table.Cell>
                    <Text>{order.customerName}</Text>
                    <Text fontSize="xs" color="fg.muted">
                      {order.customerEmail}
                    </Text>
                  </Table.Cell>
                  <Table.Cell>
                    <OrderStatusBadge status={order.status as OrderStatus} />
                  </Table.Cell>
                  <Table.Cell>{formatAmount(order.amount)}</Table.Cell>
                  <Table.Cell>{formatOrderDate(order.createdAt)}</Table.Cell>
                  <Table.Cell>
                    <HStack>
                      <IconButton
                        aria-label={`Edit order ${order.orderNumber}`}
                        size="xs"
                        variant="ghost"
                        onClick={() => navigate(`/orders/${order.id}?edit=true`)}
                      >
                        <FiEdit2 />
                      </IconButton>
                      <IconButton
                        aria-label={`Delete order ${order.orderNumber}`}
                        size="xs"
                        variant="ghost"
                        colorPalette="red"
                        onClick={() => navigate(`/orders/${order.id}?delete=true`)}
                      >
                        <FiTrash2 />
                      </IconButton>
                    </HStack>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
      )}

      {pagination && pagination.totalPages > 1 && (
        <HStack justify="space-between" mt={4}>
          <Text fontSize="sm" color="fg.muted">
            Page {pagination.page} of {pagination.totalPages} ({pagination.total} orders)
            {isFetching ? ' · Updating...' : ''}
          </Text>
          <HStack>
            <Button
              size="sm"
              variant="outline"
              disabled={pagination.page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </HStack>
        </HStack>
      )}

      <CreateOrderDrawer open={createOpen} onClose={() => setCreateOpen(false)} />
    </Box>
  );
}
