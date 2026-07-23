import { useEffect, useState, type ReactNode } from 'react';
import { ThemeProvider } from 'next-themes';
import { ChakraProvider, defaultSystem } from '@chakra-ui/react';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './store';
import { useAppSelector } from './hooks';

function ChakraColorModeSync({ children }: { children: ReactNode }) {
  const colorMode = useAppSelector((state) => state.ui.colorMode);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', colorMode);
  }, [colorMode]);

  return <>{children}</>;
}

function AppProvidersInner({ children }: { children: ReactNode }) {
  const colorMode = useAppSelector((state) => state.ui.colorMode);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <ThemeProvider attribute="class" forcedTheme={colorMode} enableSystem={false}>
      <ChakraProvider value={defaultSystem}>
        <ChakraColorModeSync>{children}</ChakraColorModeSync>
      </ChakraProvider>
    </ThemeProvider>
  );
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ReduxProvider store={store}>
      <AppProvidersInner>{children}</AppProvidersInner>
    </ReduxProvider>
  );
}
