import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Heading,
  FormControl,
  FormLabel,
  Input,
  Button,
  VStack,
  Text,
  Alert,
  Container
} from '@chakra-ui/react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Dark mode maison
  const darkMode = typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark';
  const bg = darkMode ? '#232323' : '#fff';
  const borderColor = darkMode ? '#3e2c1a' : '#e0c9a6';

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    try {
      const res = await fetch('http://localhost:4000/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setMessage('Un email de réinitialisation a été envoyé à votre adresse email.');
        setEmail('');
      } else {
        setMessage(data.error || 'Erreur lors de l\'envoi de l\'email');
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
              Mot de passe oublié
            </Heading>
            
            <Text color="gray.600" textAlign="center">
              Entrez votre adresse email pour recevoir un lien de réinitialisation.
            </Text>
            
            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <VStack spacing={4}>
                <FormControl isRequired>
                  <FormLabel>Email</FormLabel>
                  <Input
                    type="email"
                    placeholder="votre@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    size="lg"
                  />
                </FormControl>
                
                <Button
                  type="submit"
                  colorScheme="orange"
                  size="lg"
                  w="full"
                  isLoading={loading}
                  loadingText="Envoi..."
                >
                  Envoyer le lien
                </Button>
              </VStack>
            </form>
            
            <Link to="/login">
              <Text color="orange.500" textDecoration="underline" fontSize="sm">
                Retour à la connexion
              </Text>
            </Link>
            
            {message && (
              <Alert
                status={message.includes('envoyé') ? 'success' : 'error'}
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