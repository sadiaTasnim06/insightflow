import { Box, Heading, Text, VStack } from '@chakra-ui/react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export function EmptyState({ title, description, children }: EmptyStateProps) {
  return (
    <Box py={12} textAlign="center">
      <VStack gap={2}>
        <Heading size="md">{title}</Heading>
        {description && (
          <Text color="fg.muted" maxW="md">
            {description}
          </Text>
        )}
        {children}
      </VStack>
    </Box>
  );
}
