import { Box, Card, Heading, Text, VStack } from '@chakra-ui/react';
import { RegisterForm } from '../features/auth/RegisterForm';

export function RegisterPage() {
  return (
    <Box minH="100vh" display="flex" alignItems="center" justifyContent="center" bg="bg.subtle" p={4}>
      <Card.Root maxW="md" width="100%">
        <Card.Body p={{ base: 6, md: 8 }}>
          <VStack gap={6} align="stretch">
            <Box textAlign="center">
              <Heading size="lg" mb={2}>
                Create account
              </Heading>
              <Text color="fg.muted">Start tracking your business metrics</Text>
            </Box>
            <RegisterForm />
          </VStack>
        </Card.Body>
      </Card.Root>
    </Box>
  );
}
