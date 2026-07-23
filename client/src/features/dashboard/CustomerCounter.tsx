import { Card, HStack, IconButton, Skeleton, Text } from '@chakra-ui/react';
import { FiMinus, FiPlus, FiUsers } from 'react-icons/fi';
import { useUpdateCustomerCountMutation } from '../dashboard/metricsApi';

interface CustomerCounterProps {
  count: number;
  isLoading?: boolean;
}

export function CustomerCounter({ count, isLoading }: CustomerCounterProps) {
  const [updateCount, { isLoading: isUpdating }] = useUpdateCustomerCountMutation();

  if (isLoading) {
    return (
      <Card.Root>
        <Card.Body>
          <Skeleton height="20px" width="60%" mb={3} />
          <Skeleton height="32px" width="40%" />
        </Card.Body>
      </Card.Root>
    );
  }

  return (
    <Card.Root>
      <Card.Body>
        <HStack justify="space-between" mb={3}>
          <Text color="fg.muted" fontSize="sm" fontWeight="medium">
            Customers
          </Text>
          <FiUsers color="var(--chakra-colors-blue-500)" aria-hidden="true" />
        </HStack>
        <HStack justify="space-between" align="center">
          <Text fontSize="2xl" fontWeight="bold">
            {count}
          </Text>
          <HStack>
            <IconButton
              aria-label="Decrease customer count"
              size="sm"
              variant="outline"
              disabled={count <= 0 || isUpdating}
              onClick={() => updateCount({ delta: -1 })}
            >
              <FiMinus />
            </IconButton>
            <IconButton
              aria-label="Increase customer count"
              size="sm"
              variant="outline"
              disabled={isUpdating}
              onClick={() => updateCount({ delta: 1 })}
            >
              <FiPlus />
            </IconButton>
          </HStack>
        </HStack>
      </Card.Body>
    </Card.Root>
  );
}
