import { Button, ButtonGroup, Box, Link } from '@chakra-ui/react';
import { FiDollarSign, FiShoppingCart } from 'react-icons/fi';
import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Bar, BarChart, CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';
import { PageHeader } from '../components/ui/PageHeader';
import { KpiCard, KpiGrid } from '../components/ui/KpiCard';
import { ChartCard } from '../components/ui/ChartCard';
import { ErrorState } from '../components/ui/ErrorState';
import { EmptyState } from '../components/ui/EmptyState';
import { useGetSummaryQuery, useGetTrendsQuery } from '../features/dashboard/metricsApi';
import { CustomerCounter } from '../features/dashboard/CustomerCounter';
import type { MetricRange } from '../types';

const ranges: { label: string; value: MetricRange }[] = [
  { label: '7 days', value: '7d' },
  { label: '30 days', value: '30d' },
  { label: '90 days', value: '90d' },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

export function DashboardPage() {
  const [range, setRange] = useState<MetricRange>('30d');
  const { data: summary, isLoading: summaryLoading, isError: summaryError, refetch: refetchSummary } = useGetSummaryQuery(range);
  const { data: trends, isLoading: trendsLoading, isError: trendsError, refetch: refetchTrends } = useGetTrendsQuery(range);

  if (summaryError || trendsError) {
    return (
      <ErrorState
        message="Could not load dashboard data."
        onRetry={() => {
          refetchSummary();
          refetchTrends();
        }}
      />
    );
  }

  const chartData = trends?.data ?? [];
  const hasOrders = summary ? summary.orders.value > 0 || chartData.some((d) => d.orders > 0) : false;

  return (
    <Box>
      <PageHeader
        title="Dashboard"
        description="Track revenue, orders, and customers."
        actions={
          <ButtonGroup size="sm" attached variant="outline" aria-label="Date range">
            {ranges.map((item) => (
              <Button
                key={item.value}
                variant={range === item.value ? 'solid' : 'outline'}
                colorPalette={range === item.value ? 'blue' : undefined}
                onClick={() => setRange(item.value)}
              >
                {item.label}
              </Button>
            ))}
          </ButtonGroup>
        }
      />

      <KpiGrid>
        <KpiCard
          title="Revenue"
          value={summary ? formatCurrency(summary.revenue.value) : '—'}
          change={summary?.revenue.change ?? 0}
          icon={<FiDollarSign size={20} />}
          isLoading={summaryLoading}
        />
        <KpiCard
          title="Orders"
          value={summary ? String(summary.orders.value) : '—'}
          change={summary?.orders.change ?? 0}
          icon={<FiShoppingCart size={20} />}
          isLoading={summaryLoading}
        />
        <CustomerCounter count={summary?.customers.value ?? 0} isLoading={summaryLoading} />
      </KpiGrid>

      {!hasOrders && !summaryLoading && !trendsLoading ? (
        <EmptyState
          title="No order data yet"
          description="Create your first order to see revenue and order trends here."
        >
          <Link asChild color="blue.500" mt={2} display="inline-block">
            <RouterLink to="/orders">Go to Orders</RouterLink>
          </Link>
        </EmptyState>
      ) : (
        <Box display="grid" gridTemplateColumns={{ base: '1fr', xl: '1fr 1fr' }} gap={4}>
          <ChartCard title="Revenue trend" isLoading={trendsLoading} isEmpty={chartData.length === 0}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Line type="monotone" dataKey="revenue" stroke="#3182ce" strokeWidth={2} dot={false} />
            </LineChart>
          </ChartCard>

          <ChartCard title="Orders trend" isLoading={trendsLoading} isEmpty={chartData.length === 0}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="orders" fill="#38a169" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartCard>
        </Box>
      )}
    </Box>
  );
}
