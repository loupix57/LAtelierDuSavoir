import { Box, Heading, Text, Stack, Flex } from '@chakra-ui/react';

export default function Home() {
  return (
    <Flex minH="80vh" align="center" justify="center" bgGradient="linear(to-br, #fff8f0, #f7e7d3)">
      <Box
        maxW={{ base: '95vw', md: '600px' }}
        w="100%"
        bg="whiteAlpha.900"
        borderRadius="2xl"
        boxShadow="lg"
        p={{ base: 6, md: 12 }}
        textAlign="center"
      >
        <Heading
          as="h1"
          size="2xl"
          mb={2}
          fontFamily="Caveat, cursive, Segoe UI, Arial, sans-serif"
          color="orange.600"
        >
          Bienvenue à l'Atelier Du Savoir
        </Heading>
        <Text color="orange.800" fontSize="xl" mb={6}>
          Découvre, apprends, progresse à ton rythme.
        </Text>
        <Stack direction="row" spacing={6} justify="center" fontSize={{ base: '2xl', md: '3xl' }}>
          <span role="img" aria-label="livre">📚</span>
          <span role="img" aria-label="lumière">💡</span>
          <span role="img" aria-label="outil">🛠️</span>
        </Stack>
      </Box>
    </Flex>
  );
} 