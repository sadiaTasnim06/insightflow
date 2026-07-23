import { Center, Spinner, Text, VStack } from '@chakra-ui/react';

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = 'Loading...' }: LoadingStateProps) {
  return (
    <Center py={12} role="status" aria-live="polite">
      <VStack gap={3}>
        <Spinner size="lg" color="blue.500" />
        <Text color="fg.muted">{message}</Text>
      </VStack>
    </Center>
  );
}
