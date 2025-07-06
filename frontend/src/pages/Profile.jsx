import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Heading,
  Text,
  VStack,
  HStack,
  Badge,
  Avatar,
  Container
} from '@chakra-ui/react';
import useAuth from '../hooks/useAuth';

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Dark mode maison (on lit le localStorage)
  const darkMode = typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark';
  const bg = darkMode ? '#232323' : '#fff';
  const borderColor = darkMode ? '#3e2c1a' : '#e0c9a6';

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  if (!user) return null;

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.md">
        <Box
          bg={bg}
          p={8}
          borderRadius="xl"
          boxShadow="lg"
          border="1px"
          borderColor={borderColor}
        >
          <VStack spacing={6} align="stretch">
            <HStack spacing={4}>
              <Avatar size="lg" name={user.name || user.email} bg="orange.500" />
              <Box>
                <Heading size="lg" color="orange.600">
                  Mon profil
                </Heading>
                <Text color="gray.600">
                  Bienvenue, <b>{user.name || user.email}</b> !
                </Text>
              </Box>
            </HStack>
            
            <Box>
              <Text fontSize="sm" color="gray.500" textAlign="center">
                Tu pourras bientôt voir ta progression, tes achats, et tes préférences ici !
              </Text>
            </Box>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
} 