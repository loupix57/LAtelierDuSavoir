import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Heading, Text } from '@chakra-ui/react';

export default function CourseCard({ id, title, description }) {
  const navigate = useNavigate();

  // Dark mode maison (on lit le localStorage)
  const darkMode = typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark';
  const bg = darkMode ? '#232323' : '#fff8f0';
  const borderColor = darkMode ? '#3e2c1a' : '#e0c9a6';
  const hoverBg = darkMode ? '#3e2c1a' : '#f3d6b3';

  return (
    <Box
      bg={bg}
      p={{ base: 4, md: 6 }}
      borderRadius="lg"
      border="1px"
      borderColor={borderColor}
      cursor="pointer"
      transition="all 0.2s"
      maxW={{ base: '100%', sm: '350px', md: '400px' }}
      w="100%"
      _hover={{
        bg: hoverBg,
        transform: 'translateY(-2px)',
        boxShadow: 'lg'
      }}
      onClick={() => navigate(`/course/${id}`)}
      boxShadow={{ base: 'sm', md: 'md' }}
      m="auto"
    >
      <Heading size={{ base: 'sm', md: 'md' }} color="orange.600" mb={3} noOfLines={2}>
        {title}
      </Heading>
      <Text color="gray.600" noOfLines={3} fontSize={{ base: 'sm', md: 'md' }}>
        {description}
      </Text>
    </Box>
  );
} 