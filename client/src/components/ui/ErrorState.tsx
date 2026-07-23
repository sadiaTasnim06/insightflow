import { Alert, Box, Button, Text } from '@chakra-ui/react';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'Please try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <Box py={8}>
      <Alert.Root status="error" borderRadius="md">
        <Alert.Indicator />
        <Box flex="1">
          <Alert.Title>{title}</Alert.Title>
          <Alert.Description>
            <Text mt={1}>{message}</Text>
          </Alert.Description>
        </Box>
        {onRetry && (
          <Button size="sm" variant="outline" onClick={onRetry} ml={3}>
            Retry
          </Button>
        )}
      </Alert.Root>
    </Box>
  );
}
