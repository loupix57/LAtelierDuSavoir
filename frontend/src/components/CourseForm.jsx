import React, { useState, useEffect } from 'react';
import {
  VStack,
  Input,
  Textarea,
  Button,
  HStack
} from '@chakra-ui/react';
import { FormControl, FormLabel } from '@chakra-ui/form-control';

export default function CourseForm({ initialValues = {}, onSubmit, onCancel, submitLabel = 'Ajouter', loading = false }) {
  const [title, setTitle] = useState(initialValues.title || '');
  const [description, setDescription] = useState(initialValues.description || '');
  const [content, setContent] = useState(initialValues.content || '');

  useEffect(() => {
    setTitle(initialValues.title || '');
    setDescription(initialValues.description || '');
    setContent(initialValues.content || '');
  }, [initialValues]);

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit({ title, description, content });
  };

  return (
    <form onSubmit={handleSubmit}>
      <VStack spacing={4} align="stretch">
        <FormControl isRequired>
          <FormLabel>Titre</FormLabel>
          <Input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Titre du cours"
            size="lg"
          />
        </FormControl>
        
        <FormControl isRequired>
          <FormLabel>Description</FormLabel>
          <Input
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Description du cours"
            size="lg"
          />
        </FormControl>
        
        <FormControl>
          <FormLabel>Contenu</FormLabel>
          <Textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Contenu du cours"
            rows={4}
            resize="vertical"
            size="lg"
          />
        </FormControl>
        
        <HStack spacing={4} pt={2}>
          <Button
            type="submit"
            colorScheme="green"
            size="lg"
            isLoading={loading}
            loadingText="Enregistrement..."
          >
            {submitLabel}
          </Button>
          {onCancel && (
            <Button
              type="button"
              onClick={onCancel}
              colorScheme="orange"
              variant="outline"
              size="lg"
            >
              Annuler
            </Button>
          )}
        </HStack>
      </VStack>
    </form>
  );
} 