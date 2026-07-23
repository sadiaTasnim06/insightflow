import { Box, Card, Heading, Text, VStack } from '@chakra-ui/react';
import { LoginForm } from '../features/auth/LoginForm';

export function LoginPage() {
  return (
    <Box minH="100vh" display="flex" alignItems="center" justifyContent="center" bg="bg.subtle" p={4}>
      <Card.Root maxW="md" width="100%">
        <Card.Body p={{ base: 6, md: 8 }}>
          <VStack gap={6} align="stretch">
            <Box textAlign="center">
              <Heading size="lg" mb={2}>
                Welcome back
              </Heading>
              <Text color="fg.muted">Sign in to your InsightFlow account</Text>
            </Box>
            <LoginForm />
          </VStack>
        </Card.Body>
      </Card.Root>
    </Box>
  );
}
