import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem('token', data.token);
        setMessage('Connexion réussie !');
        setTimeout(() => navigate('/profile'), 800);
      } else {
        setMessage(data.error || 'Erreur lors de la connexion');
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
              Connexion
            </Heading>
            
            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <VStack spacing={4}>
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
                  loadingText="Connexion..."
                >
                  Se connecter
                </Button>
              </VStack>
            </form>
            
            <Link to="/forgot-password">
              <Text color="orange.500" textDecoration="underline" fontSize="sm">
                Mot de passe oublié ?
              </Text>
            </Link>
            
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