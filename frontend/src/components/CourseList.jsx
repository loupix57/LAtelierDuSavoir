import React from 'react';
import {
  VStack,
  HStack,
  Text,
  Button,
  Box
} from '@chakra-ui/react';

export default function CourseList({ courses, onEdit, onDelete, loading }) {
  // Dark mode maison (on lit le localStorage)
  const darkMode = typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark';
  const borderColor = darkMode ? '#3e2c1a' : '#e0c9a6';

  if (loading) {
    return (
      <Box textAlign="center" py={8}>
        <Text fontSize="2xl" mb={4}>⏳</Text>
        <Text color="gray.600">Chargement...</Text>
      </Box>
    );
  }

  return (
    <VStack spacing={4} align="stretch" w="full">
      {courses.map(course => (
        <Box
          key={course.id}
          p={4}
          border="1px"
          borderColor={borderColor}
          borderRadius="md"
          bg="white"
          _hover={{ bg: 'gray.50' }}
          transition="all 0.2s"
        >
          <VStack align="stretch" spacing={3}>
            <Text fontWeight="bold" fontSize="lg" color="orange.600">
              {course.title}
            </Text>
            <Text color="gray.600" fontSize="sm">
              {course.description}
            </Text>
            <HStack spacing={3} pt={2}>
              <Button
                size="sm"
                colorScheme="green"
                variant="outline"
                onClick={() => onEdit(course)}
                aria-label={`Modifier ${course.title}`}
              >
                Modifier
              </Button>
              <Button
                size="sm"
                colorScheme="red"
                variant="outline"
                onClick={() => onDelete(course.id)}
                aria-label={`Supprimer ${course.title}`}
              >
                Supprimer
              </Button>
            </HStack>
          </VStack>
        </Box>
      ))}
    </VStack>
  );
} 