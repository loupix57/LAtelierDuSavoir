import React, { useContext } from 'react';
import {
  Box,
  Heading,
  VStack,
  Container
} from '@chakra-ui/react';
import useAuth from '../../hooks/useAuth';
import useCoursesAdmin from '../../hooks/useCoursesAdmin';
import CourseForm from '../../components/CourseForm';
import CourseList from '../../components/CourseList';
import { SnackbarContext } from '../../App';

export default function AdminCourses() {
  const { token, user } = useAuth();
  const showSnackbar = useContext(SnackbarContext);
  const {
    courses, loading, msg, editId, formValues,
    handleAdd, handleEdit, handleUpdate, handleDelete,
    setEditId, setFormValues, setMsg
  } = useCoursesAdmin(token, user);

  // Dark mode maison (on lit le localStorage)
  const darkMode = typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark';
  const bg = darkMode ? '#232323' : '#fff';
  const borderColor = darkMode ? '#3e2c1a' : '#e0c9a6';

  // Affiche le snackbar à chaque message
  React.useEffect(() => {
    if (msg) {
      showSnackbar(msg, msg.includes('ajouté') || msg.includes('modifié') ? 'success' : 'error');
      setMsg('');
    }
  }, [msg, showSnackbar, setMsg]);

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
                Gestion des cours
              </Heading>
              
              {editId ? (
                <CourseForm
                  initialValues={formValues}
                  onSubmit={handleUpdate}
                  onCancel={() => { setEditId(null); setFormValues({}); }}
                  submitLabel="Modifier le cours"
                />
              ) : (
                <CourseForm onSubmit={handleAdd} submitLabel="Ajouter le cours" />
              )}
              
              <CourseList 
                courses={courses} 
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