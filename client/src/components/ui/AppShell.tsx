import {
  Box,
  Button,
  Drawer,
  Flex,
  HStack,
  IconButton,
  Text,
  VStack,
  useBreakpointValue,
} from '@chakra-ui/react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FiBarChart2, FiLogOut, FiMenu, FiMoon, FiPackage, FiSun, FiX } from 'react-icons/fi';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setSidebarOpen, toggleColorMode } from '../../app/uiSlice';
import { useLogoutMutation, useGetMeQuery } from '../../features/auth/authApi';

const navItems = [
  { to: '/', label: 'Dashboard', icon: FiBarChart2 },
  { to: '/orders', label: 'Orders', icon: FiPackage },
];

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <VStack align="stretch" gap={1} as="nav" aria-label="Main navigation">
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          onClick={onNavigate}
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.625rem 0.875rem',
            borderRadius: '0.5rem',
            fontWeight: isActive ? 600 : 500,
            background: isActive ? 'var(--chakra-colors-blue-subtle)' : 'transparent',
            color: isActive ? 'var(--chakra-colors-blue-fg)' : 'inherit',
            textDecoration: 'none',
          })}
        >
          <Icon aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </VStack>
  );
}

export function AppShell() {
  const dispatch = useAppDispatch();
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen);
  const colorMode = useAppSelector((state) => state.ui.colorMode);
  const isMobile = useBreakpointValue({ base: true, lg: false });
  const navigate = useNavigate();
  const { data } = useGetMeQuery();
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();

  const closeSidebar = () => dispatch(setSidebarOpen(false));

  const handleLogout = async () => {
    await logout().unwrap();
    sessionStorage.removeItem('token');
    navigate('/login');
  };

  const sidebarContent = (
    <Flex direction="column" height="100%" p={4}>
      <Text fontSize="xl" fontWeight="bold" mb={6} px={2}>
        InsightFlow
      </Text>
      <NavItems onNavigate={isMobile ? closeSidebar : undefined} />
      <Box mt="auto" pt={4}>
        <Text fontSize="sm" color="fg.muted" px={2} mb={2}>
          {data?.user.name}
        </Text>
        <Button
          variant="ghost"
          width="100%"
          justifyContent="flex-start"
          onClick={handleLogout}
          loading={isLoggingOut}
          aria-label="Log out"
        >
          <FiLogOut />
          Log out
        </Button>
      </Box>
    </Flex>
  );

  return (
    <Flex minH="100vh" bg="bg.subtle">
      {!isMobile && (
        <Box
          as="aside"
          width="240px"
          bg="bg"
          borderRightWidth="1px"
          borderColor="border"
          position="sticky"
          top={0}
          height="100vh"
        >
          {sidebarContent}
        </Box>
      )}

      {isMobile && (
        <Drawer.Root
          open={sidebarOpen}
          onOpenChange={(e) => dispatch(setSidebarOpen(e.open))}
          placement="start"
        >
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content>
              <Drawer.CloseTrigger asChild>
                <IconButton variant="ghost" aria-label="Close menu" position="absolute" top={3} right={3}>
                  <FiX />
                </IconButton>
              </Drawer.CloseTrigger>
              <Drawer.Body p={0}>{sidebarContent}</Drawer.Body>
            </Drawer.Content>
          </Drawer.Positioner>
        </Drawer.Root>
      )}

      <Flex direction="column" flex="1" minW={0}>
        <Box
          as="header"
          bg="bg"
          borderBottomWidth="1px"
          borderColor="border"
          px={4}
          py={3}
          position="sticky"
          top={0}
          zIndex={10}
        >
          <HStack justify="space-between">
            <HStack>
              {isMobile && (
                <IconButton
                  variant="ghost"
                  aria-label="Open menu"
                  onClick={() => dispatch(setSidebarOpen(true))}
                >
                  <FiMenu />
                </IconButton>
              )}
              <Text fontWeight="semibold" display={{ base: 'block', lg: 'none' }}>
                InsightFlow
              </Text>
            </HStack>
            <IconButton
              variant="ghost"
              aria-label={colorMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              onClick={() => dispatch(toggleColorMode())}
            >
              {colorMode === 'light' ? <FiMoon /> : <FiSun />}
            </IconButton>
          </HStack>
        </Box>

        <Box as="main" flex="1" p={{ base: 4, md: 6 }} id="main-content">
          <Outlet />
        </Box>
      </Flex>
    </Flex>
  );
}
