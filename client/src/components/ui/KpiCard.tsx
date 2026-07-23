import { Card, Skeleton, Text, HStack, Box } from '@chakra-ui/react';
import type { ReactNode } from 'react';
import { FiTrendingDown, FiTrendingUp } from 'react-icons/fi';

interface KpiCardProps {
  title: string;
  value: string;
  change: number;
  icon: ReactNode;
  isLoading?: boolean;
}

export function KpiCard({ title, value, change, icon, isLoading }: KpiCardProps) {
  const isPositive = change >= 0;

  if (isLoading) {
    return (
      <Card.Root>
        <Card.Body>
          <Skeleton height="20px" width="60%" mb={3} />
          <Skeleton height="32px" width="40%" mb={2} />
          <Skeleton height="16px" width="30%" />
        </Card.Body>
      </Card.Root>
    );
  }

  return (
    <Card.Root>
      <Card.Body>
        <HStack justify="space-between" mb={3}>
          <Text color="fg.muted" fontSize="sm" fontWeight="medium">
            {title}
          </Text>
          <Box color="blue.500" aria-hidden="true">
            {icon}
          </Box>
        </HStack>
        <Text fontSize="2xl" fontWeight="bold" mb={1}>
          {value}
        </Text>
        <HStack gap={1} color={isPositive ? 'green.500' : 'red.500'} fontSize="sm">
          {isPositive ? <FiTrendingUp aria-hidden="true" /> : <FiTrendingDown aria-hidden="true" />}
          <Text>
            {isPositive ? '+' : ''}
            {change.toFixed(1)}% vs prior period
          </Text>
        </HStack>
      </Card.Body>
    </Card.Root>
  );
}

interface KpiGridProps {
  children: ReactNode;
}

export function KpiGrid({ children }: KpiGridProps) {
  return (
    <Box
      display="grid"
      gridTemplateColumns={{ base: '1fr', sm: '1fr 1fr', lg: 'repeat(3, 1fr)' }}
      gap={4}
      mb={6}
    >
      {children}
    </Box>
  );
}
