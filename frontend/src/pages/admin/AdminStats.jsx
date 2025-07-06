import React, { useEffect, useState } from 'react';
import {
  Box,
  Heading,
  VStack,
  Text,
  SimpleGrid,
  Container
} from '@chakra-ui/react';
import { Stat, StatLabel, StatNumber, StatHelpText } from '@chakra-ui/stat';
import useAuth from '../../hooks/useAuth';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

export default function AdminStats() {
  const { token, user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Dark mode maison (on lit le localStorage)
  const darkMode = typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark';
  const bg = darkMode ? '#232323' : '#fff';
  const borderColor = darkMode ? '#3e2c1a' : '#e0c9a6';

  useEffect(() => {
    if (!user || user.id !== 1) return;
    setLoading(true);
    fetch('http://localhost:4000/api/admin/stats', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      });
  }, [token, user]);

  if (!user || user.id !== 1) return null;

  const chartData = stats ? {
    labels: ['Utilisateurs', 'Cours', 'Formations', 'Paiements'],
    datasets: [
      {
        label: 'Nombre',
        data: [stats.users, stats.courses, stats.formations, stats.payments],
        backgroundColor: [
          '#a86c2c',
          '#e7cfa4',
          '#6d4c1c',
          '#2e7d32'
        ],
      },
    ],
  } : null;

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
            <VStack spacing={8}>
              <Heading color="orange.600" textAlign="center">
                Stats & Dashboard
              </Heading>
              
              {loading ? (
                <Box textAlign="center" py={12}>
                  <Text fontSize="4xl" mb={4}>⏳</Text>
                  <Text color="gray.600">Chargement des statistiques...</Text>
                </Box>
              ) : stats && (
                <>
                  <SimpleGrid columns={{ base: 2, md: 4 }} spacing={6} w="full">
                    <Stat>
                      <StatLabel>Utilisateurs</StatLabel>
                      <StatNumber color="orange.600">{stats.users}</StatNumber>
                      <StatHelpText>Inscrits</StatHelpText>
                    </Stat>
                    <Stat>
                      <StatLabel>Cours</StatLabel>
                      <StatNumber color="green.600">{stats.courses}</StatNumber>
                      <StatHelpText>Créés</StatHelpText>
                    </Stat>
                    <Stat>
                      <StatLabel>Formations</StatLabel>
                      <StatNumber color="blue.600">{stats.formations}</StatNumber>
                      <StatHelpText>Créées</StatHelpText>
                    </Stat>
                    <Stat>
                      <StatLabel>Paiements</StatLabel>
                      <StatNumber color="purple.600">{stats.payments}</StatNumber>
                      <StatHelpText>Enregistrés</StatHelpText>
                    </Stat>
                  </SimpleGrid>
                  
                  <Box w="full" maxW="600px">
                    <Text fontSize="lg" fontWeight="bold" mb={4} textAlign="center">
                      Vue globale
                    </Text>
                    <Bar 
                      data={chartData} 
                      options={{
                        responsive: true,
                        plugins: { 
                          legend: { display: false }, 
                          title: { display: false }
                        }
                      }} 
                    />
                  </Box>
                  
                  <Box w="full" maxW="400px">
                    <Text fontSize="lg" fontWeight="bold" mb={4} textAlign="center">
                      Répartition
                    </Text>
                    <Pie 
                      data={chartData} 
                      options={{
                        plugins: { 
                          legend: { position: 'bottom' }, 
                          title: { display: false }
                        }
                      }} 
                    />
                  </Box>
                </>
              )}
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
} 