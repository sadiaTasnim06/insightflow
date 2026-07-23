import { Box, Heading, Text, VStack } from '@chakra-ui/react';
import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <Box
      display="flex"
      flexDirection={{ base: 'column', md: 'row' }}
      alignItems={{ base: 'flex-start', md: 'center' }}
      justifyContent="space-between"
      gap={4}
      mb={6}
    >
      <VStack align="flex-start" gap={1}>
        <Heading as="h1" size="lg">
          {title}
        </Heading>
        {description && <Text color="fg.muted">{description}</Text>}
      </VStack>
      {actions}
    </Box>
  );
}
