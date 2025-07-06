import React, { useState } from 'react';
import {
  Box,
  Heading,
  Input,
  Button,
  VStack,
  Text,
  Alert,
  Container
} from '@chakra-ui/react';
import { FormControl, FormLabel } from '@chakra-ui/form-control';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Dark mode maison (on lit le localStorage)
  const darkMode = typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark';
  const bg = darkMode ? '#232323' : '#fff';
  const borderColor = darkMode ? '#3e2c1a' : '#e0c9a6';

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('http://localhost:4000/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Inscription réussie ! Tu peux te connecter.');
        setForm({ name: '', email: '', password: '' });
      } else {
        setMessage(data.error || 'Erreur lors de l\'inscription');
      }
    } catch (err) {
      setMessage('Erreur réseau');
    }
    setLoading(false);
  };

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.sm">
        <Box
          bg={bg}
          p={8}
          borderRadius="xl"
          boxShadow="lg"
          border="1px"
          borderColor={borderColor}
        >
          <VStack spacing={6}>
            <Heading color="orange.600" textAlign="center">
              Inscription
            </Heading>
            
            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <VStack spacing={4}>
                <FormControl>
                  <FormLabel>Prénom (optionnel)</FormLabel>
                  <Input
                    type="text"
                    name="name"
                    placeholder="Ton prénom"
                    value={form.name}
                    onChange={handleChange}
                    size="lg"
                  />
                </FormControl>
                
                <FormControl isRequired>
                  <FormLabel>Email</FormLabel>
                  <Input
                    type="email"
                    name="email"
                    placeholder="votre@email.com"
                    value={form.email}
                    onChange={handleChange}
                    size="lg"
                  />
                </FormControl>
                
                <FormControl isRequired>
                  <FormLabel>Mot de passe</FormLabel>
                  <Input
                    type="password"
                    name="password"
                    placeholder="Votre mot de passe"
                    value={form.password}
                    onChange={handleChange}
                    size="lg"
                  />
                </FormControl>
                
                <Button
                  type="submit"
                  colorScheme="orange"
                  size="lg"
                  w="full"
                  isLoading={loading}
                  loadingText="Inscription..."
                >
                  S'inscrire
                </Button>
              </VStack>
            </form>
            
            {message && (
              <Alert
                status={message.includes('réussie') ? 'success' : 'error'}
                borderRadius="md"
              >
                {message}
              </Alert>
            )}
          </VStack>
        </Box>
      </Container>
    </Box>
  );
} 