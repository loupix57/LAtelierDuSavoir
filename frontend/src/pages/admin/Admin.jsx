import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Heading,
  VStack,
  Button,
  Text,
  Container,
  SimpleGrid
} from '@chakra-ui/react';
import useAuth from '../../hooks/useAuth';

export default function Admin() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Dark mode maison (on lit le localStorage)
  const darkMode = typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark';
  const bg = darkMode ? '#232323' : '#fff';
  const borderColor = darkMode ? '#3e2c1a' : '#e0c9a6';

  useEffect(() => {
    if (!user || user.role !== 'admin') navigate('/');
  }, [user, navigate]);

  if (!user || user.role !== 'admin') return null;

  const adminLinks = [
    { to: '/admin/courses', label: 'Gérer les cours', icon: '📚', color: 'blue' },
    { to: '/admin/formations', label: 'Gérer les formations', icon: '🎓', color: 'green' },
    { to: '/admin/users', label: 'Gérer les utilisateurs', icon: '👥', color: 'purple' },
    { to: '/admin/stats', label: 'Stats & Dashboard', icon: '📊', color: 'orange' }
  ];

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.lg">
        <VStack spacing={8}>
          <Box
            bg={bg}
            p={8}
            borderRadius="xl"
            boxShadow="lg"
            border="1px"
            borderColor={borderColor}
            w="full"
          >
            <VStack spacing={6}>
              <Heading color="orange.600" textAlign="center">
                Admin - Atelier Du Savoir
              </Heading>
              
              <Text color="gray.600" textAlign="center" fontSize="lg">
                Ici tu peux tout piloter, ajouter/modifier/supprimer des contenus, voir les stats, etc.
              </Text>
              
              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} w="full">
                {adminLinks.map((link) => (
                  <Link key={link.to} to={link.to}>
                    <Button
                      w="full"
                      h="120px"
                      colorScheme={link.color}
                      variant="outline"
                      size="lg"
                      flexDirection="column"
                      gap={3}
                      _hover={{
                        transform: 'translateY(-2px)',
                        boxShadow: 'lg'
                      }}
                      transition="all 0.2s"
                    >
                      <Text fontSize="2xl">{link.icon}</Text>
                      {link.label}
                    </Button>
                  </Link>
                ))}
              </SimpleGrid>
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
} 