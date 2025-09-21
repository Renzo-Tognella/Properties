import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import HouseIcon from '../components/HouseIcon';
import { Property } from '../types/Property';
import { getProperties } from '../services/api';

const Container = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
`;

const Header = styled.header`
  background: white;
  padding: 15px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const Logo = styled(Link)`
  font-size: 24px;
  font-weight: bold;
  color: #333;
  text-decoration: none;
`;

const Navigation = styled.nav`
  display: flex;
  gap: 30px;
  align-items: center;
`;

const NavLink = styled(Link)`
  color: #333;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;

  &:hover {
    color: #007bff;
  }
`;

const AuthButtons = styled.div`
  display: flex;
  gap: 15px;
`;

const SignUpButton = styled.button`
  background: transparent;
  border: 1px solid #333;
  color: #333;
  padding: 8px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;

  &:hover {
    background: #333;
    color: white;
  }
`;

const LoginButton = styled.button`
  background: #333;
  border: none;
  color: white;
  padding: 8px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;

  &:hover {
    background: #555;
  }
`;

const CarouselSection = styled.section`
  padding: 40px 0;
  background: white;
`;

const CarouselContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const CarouselTitle = styled.h2`
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 30px;
  text-align: center;
  color: #333;
`;

const CarouselWrapper = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 12px;
`;

const CarouselTrack = styled.div<{ currentIndex: number }>`
  display: flex;
  transition: transform 0.5s ease;
  transform: translateX(-${props => props.currentIndex * 100}%);
`;

const CarouselSlide = styled.div`
  min-width: 100%;
  position: relative;
`;

const CarouselImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
`;

const CarouselContent = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  color: white;
  padding: 40px;
`;

const CarouselPropertyName = styled.h3`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 10px;
`;

const CarouselPropertyDetails = styled.p`
  font-size: 16px;
  opacity: 0.9;
`;

const CarouselNavigation = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
`;

const CarouselDot = styled.button<{ active: boolean }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background: ${props => props.active ? '#333' : '#ccc'};
  cursor: pointer;
  transition: background 0.3s;
`;

const PropertiesSection = styled.section`
  padding: 60px 0;
`;

const PropertiesContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const PropertiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
  margin-bottom: 40px;
`;

const PropertyCard = styled(Link)`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  text-decoration: none;
  color: inherit;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  }
`;

const PropertyImage = styled.img`
  width: 100%;
  height: 250px;
  object-fit: cover;
`;

const PropertyInfo = styled.div`
  padding: 20px;
`;

const PropertyName = styled.h3`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
`;

const PropertyLocation = styled.p`
  color: #666;
  margin-bottom: 12px;
  font-size: 14px;
`;

const PropertyDetails = styled.div`
  display: flex;
  gap: 15px;
  margin-bottom: 12px;
  font-size: 14px;
  color: #666;
`;

const PropertyPrice = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #333;
`;

const LoadMoreButton = styled.button`
  display: block;
  margin: 0 auto;
  background: #333;
  color: white;
  border: none;
  padding: 15px 40px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #555;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const Properties: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [displayedProperties, setDisplayedProperties] = useState<Property[]>([]);
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const PROPERTIES_PER_PAGE = 3;

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const data = await getProperties();
        setProperties(data);
        setDisplayedProperties(data.slice(0, PROPERTIES_PER_PAGE));
      } catch (error) {
        console.error('Erro ao carregar propriedades:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCarouselIndex(prev => 
        prev === properties.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [properties.length]);

  const loadMoreProperties = () => {
    setLoadingMore(true);
    setTimeout(() => {
      const currentCount = displayedProperties.length;
      const nextProperties = properties.slice(0, currentCount + PROPERTIES_PER_PAGE);
      setDisplayedProperties(nextProperties);
      setLoadingMore(false);
    }, 500);
  };

  const hasMoreProperties = displayedProperties.length < properties.length;

  if (loading) {
    return <Container>Carregando...</Container>;
  }

  return (
    <Container>
      <Header>
        <Logo to="/"><HouseIcon size={20} color="#2d3748" /> Properties</Logo>
        <Navigation>
          <NavLink to="/apartments">APARTMENTS</NavLink>
        </Navigation>
        <AuthButtons>
          <SignUpButton>SIGN UP</SignUpButton>
          <LoginButton>LOG IN</LoginButton>
        </AuthButtons>
      </Header>

      {properties.length > 0 && (
        <CarouselSection>
          <CarouselContainer>
            <CarouselTitle>Featured Properties</CarouselTitle>
            <CarouselWrapper>
              <CarouselTrack currentIndex={currentCarouselIndex}>
                {properties.slice(0, 5).map((property) => (
                  <CarouselSlide key={property.id}>
                    <CarouselImage 
                      src={property.cover_photo_url ? `http://localhost:3001${property.cover_photo_url}` : '/placeholder.jpg'} 
                      alt={property.name}
                    />
                    <CarouselContent>
                      <CarouselPropertyName>{property.name}</CarouselPropertyName>
                      <CarouselPropertyDetails>
                        {property.bedrooms} bed • {property.bathrooms} bath • {property.area}m²
                      </CarouselPropertyDetails>
                    </CarouselContent>
                  </CarouselSlide>
                ))}
              </CarouselTrack>
            </CarouselWrapper>
            <CarouselNavigation>
              {properties.slice(0, 5).map((_, index) => (
                <CarouselDot
                  key={index}
                  active={index === currentCarouselIndex}
                  onClick={() => setCurrentCarouselIndex(index)}
                />
              ))}
            </CarouselNavigation>
          </CarouselContainer>
        </CarouselSection>
      )}

      <PropertiesSection>
        <PropertiesContainer>
          <PropertiesGrid>
            {displayedProperties.map((property) => (
              <PropertyCard key={property.id} to={`/property/${property.id}`}>
                <PropertyImage 
                  src={property.cover_photo_url ? `http://localhost:3001${property.cover_photo_url}` : '/placeholder.jpg'} 
                  alt={property.name}
                />
                <PropertyInfo>
                  <PropertyName>{property.name}</PropertyName>
                  <PropertyLocation>{property.city}, {property.state}</PropertyLocation>
                  <PropertyDetails>
                    <span>{property.bedrooms} bedroom</span>
                    <span>{property.bathrooms} bath</span>
                    <span>{property.area}m²</span>
                  </PropertyDetails>
                  <PropertyPrice>R$ {property.price?.toLocaleString('pt-BR')}/mês</PropertyPrice>
                </PropertyInfo>
              </PropertyCard>
            ))}
          </PropertiesGrid>

          {hasMoreProperties && (
            <LoadMoreButton 
              onClick={loadMoreProperties}
              disabled={loadingMore}
            >
              {loadingMore ? 'Loading...' : 'View more places'}
            </LoadMoreButton>
          )}
        </PropertiesContainer>
      </PropertiesSection>
    </Container>
  );
};

export default Properties;