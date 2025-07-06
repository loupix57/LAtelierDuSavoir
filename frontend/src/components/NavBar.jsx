import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Box,
  Flex,
  Button,
  useDisclosure,
  IconButton,
  Stack,
  Text,
  HStack
} from '@chakra-ui/react';
import useAuth from '../hooks/useAuth';

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { isOpen, onToggle } = useDisclosure();
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  // Couleurs fixes selon le dark mode maison
  const bg = darkMode ? '#18120a' : '#e7cfa4';
  const color = darkMode ? '#f5e9d6' : '#a86c2c';
  const borderColor = darkMode ? '#3e2c1a' : '#e0c9a6';

  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.body.setAttribute('data-theme', darkMode ? 'dark' : '');
      window.localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    }
  }, [darkMode]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleColorMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Box
      bg={bg}
      px={4}
      borderBottom={1}
      borderStyle="solid"
      borderColor={borderColor}
      boxShadow="sm"
    >
      <Flex h={16} alignItems="center" justifyContent="space-between">
        <Link to="/">
          <Text
            fontSize="2xl"
            fontWeight="bold"
            color={color}
            fontFamily="Caveat, cursive, Segoe UI, Arial, sans-serif"
          >
            Atelier Du Savoir
          </Text>
        </Link>

        <HStack spacing={4}>
          <IconButton
            size="md"
            aria-label="Toggle color mode"
            onClick={toggleColorMode}
            variant="ghost"
            style={{ color }}
          >
            {darkMode ? '☀️' : '🌙'}
          </IconButton>
          
          <IconButton
            size="md"
            aria-label="Open Menu"
            display={{ md: 'none' }}
            onClick={onToggle}
            variant="ghost"
            style={{ color }}
          >
            {isOpen ? '✖' : '☰'}
          </IconButton>
        </HStack>
      </Flex>

      <Box display={{ base: isOpen ? 'block' : 'none', md: 'none' }} pb={4}>
        <Stack as="nav" spacing={4}>
          <Link to="/catalogue">
            <Button variant="ghost" style={{ color }} w="full" justifyContent="flex-start">
              Catalogue
            </Button>
          </Link>
          {user ? (
            <>
              <Link to="/profile">
                <Button variant="ghost" style={{ color }} w="full" justifyContent="flex-start">
                  Profil
                </Button>
              </Link>
              <Button
                variant="ghost"
                style={{ color }}
                w="full"
                justifyContent="flex-start"
                onClick={handleLogout}
              >
                Déconnexion
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" style={{ color }} w="full" justifyContent="flex-start">
                  Connexion
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="ghost" style={{ color }} w="full" justifyContent="flex-start">
                  Inscription
                </Button>
              </Link>
            </>
          )}
        </Stack>
      </Box>

      <HStack spacing={4} display={{ base: 'none', md: 'flex' }}>
        <Link to="/catalogue">
          <Button variant="ghost" style={{ color }}>
            Catalogue
          </Button>
        </Link>
        {user ? (
          <>
            <Link to="/profile">
              <Button variant="ghost" style={{ color }}>
                Profil
              </Button>
            </Link>
            <Button variant="ghost" style={{ color }} onClick={handleLogout}>
              Déconnexion
            </Button>
          </>
        ) : (
          <>
            <Link to="/login">
              <Button variant="ghost" style={{ color }}>
                Connexion
              </Button>
            </Link>
            <Link to="/signup">
              <Button variant="ghost" style={{ color }}>
                Inscription
              </Button>
            </Link>
          </>
        )}
      </HStack>
    </Box>
  );
} 