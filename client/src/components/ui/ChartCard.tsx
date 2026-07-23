import { Card, Skeleton, Text, Box } from '@chakra-ui/react';
import type { ReactNode } from 'react';
import { ResponsiveContainer } from 'recharts';

interface ChartCardProps {
  title: string;
  children: ReactNode;
  isLoading?: boolean;
  isEmpty?: boolean;
}

export function ChartCard({ title, children, isLoading, isEmpty }: ChartCardProps) {
  return (
    <Card.Root height="100%">
      <Card.Header>
        <Text fontWeight="semibold">{title}</Text>
      </Card.Header>
      <Card.Body>
        {isLoading ? (
          <Skeleton height="280px" borderRadius="md" />
        ) : isEmpty ? (
          <Box height="280px" display="flex" alignItems="center" justifyContent="center">
            <Text color="fg.muted">No data for this period</Text>
          </Box>
        ) : (
          <Box height="280px" width="100%">
            <ResponsiveContainer width="100%" height="100%">
              {children as React.ReactElement}
            </ResponsiveContainer>
          </Box>
        )}
      </Card.Body>
    </Card.Root>
  );
}
