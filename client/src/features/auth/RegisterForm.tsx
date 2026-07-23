import { Box, Button, Link, Text, VStack } from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { FormField } from '../../components/ui/FormField';
import { useRegisterMutation } from './authApi';
import { registerSchema, type RegisterFormValues } from './schemas';

export function RegisterForm() {
  const navigate = useNavigate();
  const [registerUser, { isLoading, error }] = useRegisterMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      await registerUser(values).unwrap();
      navigate('/');
    } catch {
      // error shown below
    }
  };

  const apiError =
    error && 'data' in error && error.data && typeof error.data === 'object' && 'message' in error.data
      ? String(error.data.message)
      : error
        ? 'Registration failed. Try again.'
        : null;

  return (
    <Box as="form" onSubmit={handleSubmit(onSubmit)} width="100%">
      <VStack gap={4} align="stretch">
        <FormField label="Name" autoComplete="name" register={register('name')} error={errors.name} />
        <FormField label="Email" type="email" autoComplete="email" register={register('email')} error={errors.email} />
        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          register={register('password')}
          error={errors.password}
        />
        {apiError && (
          <Text color="red.500" fontSize="sm" role="alert">
            {apiError}
          </Text>
        )}
        <Button type="submit" colorPalette="blue" loading={isLoading} width="100%">
          Create account
        </Button>
        <Text fontSize="sm" color="fg.muted" textAlign="center">
          Already have an account?{' '}
          <Link asChild color="blue.500">
            <RouterLink to="/login">Log in</RouterLink>
          </Link>
        </Text>
      </VStack>
    </Box>
  );
}
