import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  Heading, 
  Text, 
  Stack, 
  Flex, 
  Button, 
  VStack, 
  HStack, 
  Container,
  SimpleGrid,
  Badge,
  Spinner
} from '@chakra-ui/react';
import CourseCard from '../components/CourseCard';

export default function Home() {
  const navigate = useNavigate();
  const [popularCourses, setPopularCourses] = useState([]);
  const [formations, setFormations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Charger les cours populaires
    fetch('http://localhost:4000/api/courses?limit=3')
      .then(res => res.json())
      .then(data => setPopularCourses(data))
      .catch(() => setPopularCourses([]));

    // Charger les formations
    fetch('http://localhost:4000/api/formations?limit=3')
      .then(res => res.json())
      .then(data => setFormations(data))
      .catch(() => setFormations([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box>
      {/* Hero Section */}
      <Flex minH={{ base: '60vh', md: '70vh' }} minW={{ base: '100%' }} align="center" justify="center" bgGradient="linear(to-br, #fff8f0, #f7e7d3)">
        <Container maxW="container.xl" px={{ base: 4, md: 8 }}>
          <VStack spacing={8} textAlign="center">
            <Heading
              as="h1"
              size={{ base: 'xl', md: '2xl', lg: '3xl' }}
              fontFamily="Caveat, cursive, Segoe UI, Arial, sans-serif"
              color="orange.600"
            >
              Bienvenue à l'Atelier Du Savoir
            </Heading>
            <Text color="orange.800" fontSize={{ base: 'md', md: 'xl' }} maxW="700px">
              Découvre, apprends, progresse à ton rythme. Des cours de qualité pour tous les niveaux.
            </Text>
            <HStack spacing={4} flexWrap="wrap" justify="center">
              <Button 
                colorScheme="orange" 
                size="lg"
                onClick={() => navigate('/catalogue')}
              >
                Découvrir les cours
              </Button>
              <Button 
                variant="outline" 
                colorScheme="orange" 
                size="lg"
                onClick={() => navigate('/signup')}
              >
                Commencer gratuitement
              </Button>
            </HStack>
            <Stack direction="row" spacing={6} fontSize={{ base: '2xl', md: '3xl' }} justify="center">
              <span role="img" aria-label="livre">📚</span>
              <span role="img" aria-label="lumière">💡</span>
              <span role="img" aria-label="outil">🛠️</span>
            </Stack>
          </VStack>
        </Container>
      </Flex>

      {/* Cours populaires */}
      <Box py={{ base: 8, md: 16 }} bg="white">
        <Container maxW="container.xl" px={{ base: 4, md: 8 }}>
          <VStack spacing={12}>
            <VStack spacing={4}>
              <Heading color="orange.600" textAlign="center" fontSize={{ base: 'xl', md: '2xl' }}>
                Cours populaires
              </Heading>
              <Text color="gray.600" textAlign="center" maxW="600px">
                Découvre nos cours les plus appréciés par la communauté
              </Text>
            </VStack>

            {loading ? (
              <Flex justify="center" py={12}>
                <Spinner size="xl" color="orange.500" />
              </Flex>
            ) : (
              <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={8} w="full">
                {popularCourses.map(course => (
                  <CourseCard 
                    key={course.id}
                    id={course.id}
                    title={course.title}
                    description={course.description}
                  />
                ))}
              </SimpleGrid>
            )}

            <Button 
              colorScheme="orange" 
              variant="outline" 
              size="lg"
              onClick={() => navigate('/catalogue')}
            >
              Voir tous les cours
            </Button>
          </VStack>
        </Container>
      </Box>

      {/* Formations */}
      {formations.length > 0 && (
        <Box py={{ base: 8, md: 16 }} bg="gray.50">
          <Container maxW="container.xl" px={{ base: 4, md: 8 }}>
            <VStack spacing={12}>
              <VStack spacing={4}>
                <Heading color="orange.600" textAlign="center" fontSize={{ base: 'xl', md: '2xl' }}>
                  Formations complètes
                </Heading>
                <Text color="gray.600" textAlign="center" maxW="600px">
                  Des parcours structurés pour maîtriser un domaine complet
                </Text>
              </VStack>

              <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={8} w="full">
                {formations.map(formation => (
                  <Box
                    key={formation.id}
                    bg="white"
                    p={6}
                    borderRadius="lg"
                    border="1px"
                    borderColor="orange.200"
                    cursor="pointer"
                    transition="all 0.2s"
                    _hover={{
                      transform: 'translateY(-2px)',
                      boxShadow: 'lg'
                    }}
                    onClick={() => navigate(`/formation/${formation.id}`)}
                  >
                    <VStack align="start" spacing={4}>
                      <Badge colorScheme="blue" fontSize="sm">
                        Formation
                      </Badge>
                      <Heading size="md" color="orange.600">
                        {formation.title}
                      </Heading>
                      <Text color="gray.600" noOfLines={3}>
                        {formation.description}
                      </Text>
                      <HStack justify="space-between" w="full">
                        <Text fontSize="lg" fontWeight="bold" color="orange.600">
                          {formation.price}€
                        </Text>
                        <Text fontSize="sm" color="gray.500">
                          {formation.duration} min
                        </Text>
                      </HStack>
                    </VStack>
                  </Box>
                ))}
              </SimpleGrid>
            </VStack>
          </Container>
        </Box>
      )}

      {/* Call to action */}
      <Box py={{ base: 8, md: 16 }} bg="orange.600" color="white">
        <Container maxW="container.xl" px={{ base: 4, md: 8 }}>
          <VStack spacing={8} textAlign="center">
            <Heading size={{ base: 'lg', md: 'xl' }}>
              Prêt à commencer ton apprentissage ?
            </Heading>
            <Text fontSize={{ base: 'md', md: 'lg' }} maxW="600px">
              Rejoins des milliers d'apprenants qui ont déjà transformé leur carrière avec nos cours.
            </Text>
            <HStack spacing={4} flexWrap="wrap" justify="center">
              <Button 
                colorScheme="white" 
                color="orange.600"
                size="lg"
                onClick={() => navigate('/signup')}
              >
                Créer un compte
              </Button>
              <Button 
                variant="outline" 
                colorScheme="white"
                size="lg"
                onClick={() => navigate('/catalogue')}
              >
                Explorer les cours
              </Button>
            </HStack>
          </VStack>
        </Container>
      </Box>
    </Box>
  );
} 