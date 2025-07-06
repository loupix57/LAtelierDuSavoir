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
  Container,
  Flex
} from '@chakra-ui/react';
import useAuth from '../hooks/useAuth';

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Dark mode maison (on lit le localStorage)
  const darkMode = typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark';
  const bg = darkMode ? '#232323' : '#f7fafd';
  const cardBg = darkMode ? '#18120a' : '#fff';
  const borderColor = darkMode ? '#3e2c1a' : '#e0c9a6';

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  if (!user) return null;

  return (
    <Box bg={bg} minH="100vh" py={{ base: 6, md: 12 }}>
      <Flex justify="center" align="flex-start" minH="80vh" minW={{ base: '100%', md: 'container.md' }}>
        <Box
          bg={cardBg}
          p={{ base: 4, md: 8 }}
          borderRadius="2xl"
          boxShadow="xl"
          border="1px"
          borderColor={borderColor}
          w="full"
          maxW={{ base: '95vw', sm: '600px', md: '700px' }}
          mt={4}
        >
          <VStack spacing={6} align="stretch">
            <HStack spacing={6} align="center">
              <Avatar size="xl" name={user.name || user.email} bg="orange.500" color="white" fontWeight="bold" fontSize="2xl" />
              <Box>
                <Heading size={{ base: 'md', md: 'lg' }} color="orange.600" mb={1}>
                  Mon profil
                </Heading>
                <Text color="gray.700" fontSize={{ base: 'md', md: 'lg' }}>
                  Bienvenue, <b>{user.name || user.email}</b> !
                </Text>
                <Text color="gray.500" fontSize="sm" mt={1}>
                  Email : <b>{user.email}</b>
                </Text>
                {user.created_at && (
                  <Text color="gray.400" fontSize="sm" mt={1}>
                    Inscrit depuis : {new Date(user.created_at).toLocaleDateString('fr-FR')}
                  </Text>
                )}
              </Box>
            </HStack>
            <Box>
              <Text fontSize="sm" color="gray.500" textAlign="center">
                Tu pourras bientôt voir ta progression, tes achats, et tes préférences ici !
              </Text>
            </Box>
          </VStack>
        </Box>
      </Flex>
    </Box>
  );
} 