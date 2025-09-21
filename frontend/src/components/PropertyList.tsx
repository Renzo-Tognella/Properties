import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Property } from '../types/Property';
import { propertyService } from '../services/api';
import PropertyCard from './PropertyCard';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

const Header = styled.div`
  margin-bottom: 32px;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: #2d3748;
  margin: 0 0 8px 0;
`;

const Subtitle = styled.p`
  font-size: 16px;
  color: #718096;
  margin: 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  margin-top: 32px;
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #718096;
`;

const ErrorContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #e53e3e;
  text-align: center;
`;

const PropertyList: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        const data = await propertyService.getAll();
        setProperties(data);
      } catch (err) {
        setError('Erro ao carregar propriedades. Verifique se a API está rodando.');
        console.error('Erro ao buscar propriedades:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  if (loading) {
    return (
      <Container>
        <LoadingContainer>
          Carregando propriedades...
        </LoadingContainer>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <ErrorContainer>
          {error}
        </ErrorContainer>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>Propriedades Disponíveis</Title>
        <Subtitle>
          Encontre a propriedade perfeita para você
        </Subtitle>
      </Header>

      <Grid>
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </Grid>
    </Container>
  );
};

export default PropertyList;