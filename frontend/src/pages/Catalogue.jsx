import React, { useEffect, useState } from 'react';
import {
  Box,
  Heading,
  Input,
  VStack,
  HStack,
  Button,
  Text,
  Container,
  SimpleGrid
} from '@chakra-ui/react';
import CourseCard from '../components/CourseCard';

export default function Catalogue() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const limit = 5;

  // Dark mode maison (on lit le localStorage)
  const darkMode = typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark';
  const bg = darkMode ? '#232323' : '#f7e7d3';

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:4000/api/courses?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`)
      .then(res => res.json())
      .then(data => {
        setCourses(data);
        setHasMore(data.length === limit);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [page, search]);

  const handleSearch = e => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <Box bg={bg} minH="100vh" py={{ base: 6, md: 10 }}>
      <Container minW={{ base: '100%', md: 'container.md' }} px={{ base: 4, md: 8 }}>
        <VStack spacing={8} align="stretch">
          <Heading color="orange.600" textAlign="center" fontSize={{ base: 'xl', md: '2xl' }}>
            Catalogue des cours
          </Heading>
          
          <Input
            placeholder="Rechercher un cours..."
            value={search}
            onChange={handleSearch}
            size="lg"
            maxW="600px"
            bg="white"
            borderColor="orange.200"
            _focus={{ borderColor: 'orange.400', boxShadow: 'outline' }}
            alignSelf="center"
          />

          {loading ? (
            <Box textAlign="center" py={12}>
              <Text fontSize="4xl" mb={4}>⏳</Text>
              <Text color="gray.600">Chargement...</Text>
            </Box>
          ) : courses.length === 0 ? (
            <Box textAlign="center" py={12}>
              <Text fontSize="lg" color="gray.600">Aucun cours trouvé.</Text>
            </Box>
          ) : (
            <>
              <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={8} w="full">
                {courses.map(course => (
                  <CourseCard 
                    key={course.id} 
                    id={course.id}
                    title={course.title} 
                    description={course.description} 
                  />
                ))}
              </SimpleGrid>
              
              <HStack spacing={4} mt={8} justify="center">
                <Button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  colorScheme="orange"
                  variant="outline"
                >
                  Précédent
                </Button>
                <Text color="gray.600">Page {page}</Text>
                <Button
                  onClick={() => setPage(p => p + 1)}
                  disabled={!hasMore}
                  colorScheme="orange"
                  variant="outline"
                >
                  Suivant
                </Button>
              </HStack>
            </>
          )}
        </VStack>
      </Container>
    </Box>
  );
} 