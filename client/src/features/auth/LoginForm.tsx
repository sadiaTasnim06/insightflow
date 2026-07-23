import { Box, Button, Link, Text, VStack } from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { FormField } from '../../components/ui/FormField';
import { useLoginMutation } from './authApi';
import { loginSchema, type LoginFormValues } from './schemas';

export function LoginForm() {
  const navigate = useNavigate();
  const [login, { isLoading, error }] = useLoginMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await login(values).unwrap();
      navigate('/');
    } catch {
      // error shown below
    }
  };

  const apiError =
    error && 'data' in error && error.data && typeof error.data === 'object' && 'message' in error.data
      ? String(error.data.message)
      : error
        ? 'Login failed. Check your credentials.'
        : null;

  return (
    <Box as="form" onSubmit={handleSubmit(onSubmit)} width="100%">
      <VStack gap={4} align="stretch">
        <FormField label="Email" type="email" autoComplete="email" register={register('email')} error={errors.email} />
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          register={register('password')}
          error={errors.password}
        />
        {apiError && (
          <Text color="red.500" fontSize="sm" role="alert">
            {apiError}
          </Text>
        )}
        <Button type="submit" colorPalette="blue" loading={isLoading} width="100%">
          Log in
        </Button>
        <Text fontSize="sm" color="fg.muted" textAlign="center">
          No account?{' '}
          <Link asChild color="blue.500">
            <RouterLink to="/register">Register</RouterLink>
          </Link>
        </Text>
        <Text fontSize="xs" color="fg.muted" textAlign="center">
          Demo: demo@insightflow.com / Demo123!
        </Text>
      </VStack>
    </Box>
  );
}
