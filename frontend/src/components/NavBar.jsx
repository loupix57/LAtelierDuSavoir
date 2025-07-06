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
  HStack,
  useBreakpointValue
} from '@chakra-ui/react';
import useAuth from '../hooks/useAuth';

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { isOpen, onToggle, onClose } = useDisclosure();
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  // Modern UI : fond blanc, ombre, couleurs plus marquées
  const bg = darkMode ? '#18120a' : '#fff';
  const color = darkMode ? '#f5e9d6' : '#a86c2c';
  const borderColor = darkMode ? '#3e2c1a' : '#e0c9a6';
  const shadow = darkMode ? 'md' : 'sm';

  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.body.setAttribute('data-theme', darkMode ? 'dark' : '');
      window.localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    }
  }, [darkMode]);

  // Fermer le menu burger si on passe en desktop
  const isDesktop = useBreakpointValue({ base: false, md: true });
  useEffect(() => {
    if (isDesktop && isOpen) onClose();
  }, [isDesktop, isOpen, onClose]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleColorMode = () => {
    setDarkMode(!darkMode);
  };

  const handleMenuClick = (to) => {
    navigate(to);
    if (isOpen) onToggle();
  };

  return (
    <Box
      bg={bg}
      px={{ base: 2, md: 8 }}
      borderBottom={1}
      borderStyle="solid"
      borderColor={borderColor}
      boxShadow={shadow}
      position="sticky"
      top={0}
      zIndex={10}
    >
      <Flex
        h={{ base: 16, md: 20 }}
        alignItems="center"
        justifyContent="center"
        position="relative"
      >
        {/* Logo centré, effet au hover */}
        <Box position="absolute" left={0} top="50%" transform="translateY(-50%)">
        <Link to="/">
          <Text
              fontSize={{ base: '2xl', md: '3xl' }}
            fontWeight="bold"
            color={color}
            fontFamily="Caveat, cursive, Segoe UI, Arial, sans-serif"
              pl={{ base: 1, md: 0 }}
              letterSpacing="1px"
              transition="all 0.2s"
              _hover={{
                color: darkMode ? '#ffb86b' : '#d97706',
                transform: 'scale(1.04) rotate(-2deg)',
                textShadow: '0 2px 8px #f5e9d6',
              }}
              cursor="pointer"
          >
            Atelier Du Savoir
          </Text>
        </Link>
        </Box>
        {/* Menu desktop centré */}
        <HStack
          spacing={4}
          display={{ base: 'none', md: 'flex' }}
          alignItems="center"
          justifyContent="center"
        >
          <Button variant="ghost" style={{ color }} onClick={() => handleMenuClick('/catalogue')} fontWeight="bold" fontSize="lg" borderRadius="md" px={5} _hover={{ bg: 'orange.50', color: 'orange.600' }}>
            Catalogue
          </Button>
          {user ? (
            <>
              <Button variant="ghost" style={{ color }} onClick={() => handleMenuClick('/profile')} fontWeight="bold" fontSize="lg" borderRadius="md" px={5} _hover={{ bg: 'orange.50', color: 'orange.600' }}>
                Profil
              </Button>
              <Button variant="ghost" style={{ color }} onClick={handleLogout} fontWeight="bold" fontSize="lg" borderRadius="md" px={5} _hover={{ bg: 'orange.50', color: 'orange.600' }}>
                Déconnexion
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" style={{ color }} onClick={() => handleMenuClick('/login')} fontWeight="bold" fontSize="lg" borderRadius="md" px={5} _hover={{ bg: 'orange.50', color: 'orange.600' }}>
                Connexion
              </Button>
              <Button variant="ghost" style={{ color }} onClick={() => handleMenuClick('/signup')} fontWeight="bold" fontSize="lg" borderRadius="md" px={5} _hover={{ bg: 'orange.50', color: 'orange.600' }}>
                Inscription
              </Button>
            </>
          )}
        </HStack>
        {/* Icônes à droite */}
        <HStack spacing={2} position="absolute" right={0} top="50%" transform="translateY(-50%)">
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

      {/* Menu mobile */}
      <Box display={{ base: isOpen ? 'block' : 'none', md: 'none' }} pb={4}>
        <Stack as="nav" spacing={2} align="center">
          <Button variant="ghost" style={{ color }} w="full" justifyContent="flex-start" onClick={() => handleMenuClick('/catalogue')} fontWeight="bold" fontSize="lg" borderRadius="md" _hover={{ bg: 'orange.50', color: 'orange.600' }}>
              Catalogue
            </Button>
          {user ? (
            <>
              <Button variant="ghost" style={{ color }} w="full" justifyContent="flex-start" onClick={() => handleMenuClick('/profile')} fontWeight="bold" fontSize="lg" borderRadius="md" _hover={{ bg: 'orange.50', color: 'orange.600' }}>
                  Profil
                </Button>
              <Button
                variant="ghost"
                style={{ color }}
                w="full"
                justifyContent="flex-start"
                onClick={() => { handleLogout(); if (isOpen) onToggle(); }}
                fontWeight="bold"
                fontSize="lg"
                borderRadius="md"
                _hover={{ bg: 'orange.50', color: 'orange.600' }}
              >
                Déconnexion
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" style={{ color }} w="full" justifyContent="flex-start" onClick={() => handleMenuClick('/login')} fontWeight="bold" fontSize="lg" borderRadius="md" _hover={{ bg: 'orange.50', color: 'orange.600' }}>
                  Connexion
                </Button>
              <Button variant="ghost" style={{ color }} w="full" justifyContent="flex-start" onClick={() => handleMenuClick('/signup')} fontWeight="bold" fontSize="lg" borderRadius="md" _hover={{ bg: 'orange.50', color: 'orange.600' }}>
                  Inscription
                </Button>
            </>
          )}
        </Stack>
      </Box>
    </Box>
  );
} 