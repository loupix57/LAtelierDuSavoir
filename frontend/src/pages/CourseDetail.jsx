import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Heading,
  Text,
  VStack,
  HStack,
  Button,
  Container,
  Badge,
  Divider,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  List,
  ListItem,
  ListIcon,
  Alert,
  AlertIcon,
  Spinner,
  Flex,
  Center,
  Icon
} from '@chakra-ui/react';
import { CheckCircleIcon, TimeIcon, StarIcon, WarningTwoIcon } from '@chakra-ui/icons';
import useAuth from '../hooks/useAuth';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Dark mode maison
  const darkMode = typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark';
  const bg = darkMode ? '#232323' : '#f7e7d3';

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:4000/api/courses/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Cours non trouvé');
        return res.json();
      })
      .then(data => {
        setCourse(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handlePurchase = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const res = await fetch('http://localhost:4000/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          courseId: course.id,
          amount: course.price
        })
      });

      if (res.ok) {
        // Rediriger vers le cours ou afficher un message de succès
        navigate('/profile');
      } else {
        setError('Erreur lors de l\'achat');
      }
    } catch (err) {
      setError('Erreur réseau');
    }
  };

  if (loading) {
    return (
      <Box bg={bg} minH="100vh" py={{ base: 4, md: 8 }}>
        <Container maxW="container.xl" px={{ base: 4, md: 8 }}>
          <Flex justify="center" align="center" minH="60vh">
            <Spinner size="xl" color="orange.500" />
          </Flex>
        </Container>
      </Box>
    );
  }

  if (error || !course) {
    return (
      <Box bg={bg} minH="100vh" py={{ base: 4, md: 8 }}>
        <Container maxW="container.sm" px={{ base: 4, md: 8 }}>
          <Center minH="60vh">
            <VStack spacing={8} w="100%">
              <Box
                bg="white"
                p={{ base: 6, md: 10 }}
                borderRadius="2xl"
                boxShadow="2xl"
                border="1px"
                borderColor="orange.200"
                w="100%"
                maxW="400px"
                textAlign="center"
              >
                <Icon as={WarningTwoIcon} boxSize={16} color="orange.400" mb={4} />
                <Heading size={{ base: 'md', md: 'lg' }} color="orange.600" mb={2}>
                  Oups, ce cours n'existe pas !
                </Heading>
                <Text color="gray.600" mb={6} fontSize={{ base: 'sm', md: 'md' }}>
                  Le cours que tu cherches n'est pas disponible ou a été supprimé.<br />
                  Tu peux revenir au catalogue pour découvrir d'autres contenus.
                </Text>
                <Button colorScheme="orange" size="lg" onClick={() => navigate('/catalogue')}>
                  Retour au catalogue
                </Button>
              </Box>
            </VStack>
          </Center>
        </Container>
      </Box>
    );
  }

  return (
    <Box bg={bg} minH="100vh" py={{ base: 4, md: 8 }}>
      <Container maxW="container.xl" px={{ base: 4, md: 8 }}>
        <VStack spacing={8} align="stretch">
          {/* En-tête du cours */}
          <Box
            bg="white"
            p={{ base: 4, md: 8 }}
            borderRadius="xl"
            boxShadow="lg"
            border="1px"
            borderColor="orange.200"
          >
            <VStack spacing={6} align="stretch">
              <HStack justify="space-between" align={{ base: 'stretch', md: 'start' }} flexDir={{ base: 'column', md: 'row' }} gap={4}>
                <VStack align="start" spacing={2} w="full">
                  <Heading color="orange.600" size={{ base: 'lg', md: 'xl' }}>
                    {course.title}
                  </Heading>
                  <Text color="gray.600" fontSize={{ base: 'md', md: 'lg' }}>
                    {course.description}
                  </Text>
                </VStack>
                <VStack align="end" spacing={2} w={{ base: 'full', md: 'auto' }}>
                  <Badge colorScheme="green" fontSize="md" p={2}>
                    {course.level}
                  </Badge>
                  <Text fontSize={{ base: 'xl', md: '2xl' }} fontWeight="bold" color="orange.600">
                    {course.price}€
                  </Text>
                </VStack>
              </HStack>

              <HStack spacing={6} color="gray.600" flexWrap="wrap">
                <HStack>
                  <TimeIcon />
                  <Text>{course.duration} min</Text>
                </HStack>
                <HStack>
                  <StarIcon />
                  <Text>4.5/5</Text>
                </HStack>
              </HStack>

              <Divider />

              <Text color="gray.700" fontSize={{ base: 'sm', md: 'md' }}>
                {course.content}
              </Text>

              <Button
                colorScheme="orange"
                size="lg"
                onClick={handlePurchase}
                w="full"
              >
                Acheter ce cours
              </Button>
            </VStack>
          </Box>

          {/* Contenu du cours */}
          {course.chapters && course.chapters.length > 0 && (
            <Box
              bg="white"
              p={{ base: 4, md: 8 }}
              borderRadius="xl"
              boxShadow="lg"
              border="1px"
              borderColor="orange.200"
            >
              <VStack spacing={6} align="stretch">
                <Heading color="orange.600" size={{ base: 'md', md: 'lg' }}>
                  Contenu du cours
                </Heading>

                <Accordion allowMultiple>
                  {course.chapters.map((chapter, index) => (
                    <AccordionItem key={chapter.id}>
                      <AccordionButton py={4}>
                        <Box flex="1" textAlign="left">
                          <Text fontWeight="bold" fontSize={{ base: 'sm', md: 'md' }}>
                            Chapitre {index + 1}: {chapter.title}
                          </Text>
                        </Box>
                        <AccordionIcon />
                      </AccordionButton>
                      <AccordionPanel pb={4}>
                        {chapter.paragraphs && chapter.paragraphs.length > 0 ? (
                          <List spacing={3}>
                            {chapter.paragraphs.map((paragraph, pIndex) => (
                              <ListItem key={paragraph.id}>
                                <ListIcon as={CheckCircleIcon} color="green.500" />
                                <Text color="gray.700" fontSize={{ base: 'sm', md: 'md' }}>
                                  {paragraph.content}
                                </Text>
                              </ListItem>
                            ))}
                          </List>
                        ) : (
                          <Text color="gray.500">Aucun contenu disponible</Text>
                        )}
                      </AccordionPanel>
                    </AccordionItem>
                  ))}
                </Accordion>
              </VStack>
            </Box>
          )}
        </VStack>
      </Container>
    </Box>
  );
} 