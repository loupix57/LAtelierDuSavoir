import React from 'react';
import {
  Box,
  Heading,
  VStack,
  Alert,
  Container
} from '@chakra-ui/react';
import useAuth from '../../hooks/useAuth';
import useFormationsAdmin from '../../hooks/useFormationsAdmin';
import FormationForm from '../../components/FormationForm';
import FormationList from '../../components/FormationList';

export default function AdminFormations() {
  const { token, user } = useAuth();
  const {
    formations, loading, msg, editId, formValues,
    handleAdd, handleEdit, handleUpdate, handleDelete,
    setEditId, setFormValues
  } = useFormationsAdmin(token, user);

  // Dark mode maison (on lit le localStorage)
  const darkMode = typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark';
  const bg = darkMode ? '#232323' : '#fff';
  const borderColor = darkMode ? '#3e2c1a' : '#e0c9a6';

  if (!user || user.role !== 'admin') return null;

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
            <VStack spacing={6} align="stretch">
              <Heading color="orange.600" textAlign="center">
                Gestion des formations
              </Heading>
              
              {editId ? (
                <FormationForm
                  initialValues={formValues}
                  onSubmit={handleUpdate}
                  onCancel={() => { setEditId(null); setFormValues({}); }}
                  submitLabel="Modifier la formation"
                />
              ) : (
                <FormationForm onSubmit={handleAdd} submitLabel="Ajouter la formation" />
              )}
              
              {msg && (
                <Alert
                  status={msg.includes('ajoutée') || msg.includes('modifiée') ? 'success' : 'error'}
                  borderRadius="md"
                >
                  {msg}
                </Alert>
              )}
              
              <FormationList 
                formations={formations} 
                onEdit={handleEdit} 
                onDelete={handleDelete} 
                loading={loading} 
              />
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
} 