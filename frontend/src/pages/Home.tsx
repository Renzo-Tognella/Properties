import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import HouseIcon from '../components/HouseIcon';
import { Property } from '../types/Property';
import { getProperties } from '../services/api';

const HeroSection = styled.section`
  height: 100vh;
  background-image: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/hero-background.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: white;
  position: relative;
`;

const Header = styled.header`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 10;
`;

const Logo = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: white;
`;

const Navigation = styled.nav`
  display: flex;
  gap: 30px;
  align-items: center;
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: opacity 0.3s;

  &:hover {
    opacity: 0.8;
  }
`;

const AuthButtons = styled.div`
  display: flex;
  gap: 15px;
`;

const SignUpButton = styled.button`
  background: transparent;
  border: 1px solid white;
  color: white;
  padding: 8px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;

  &:hover {
    background: white;
    color: #333;
  }
`;

const LoginButton = styled.button`
  background: white;
  border: none;
  color: #333;
  padding: 8px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;

  &:hover {
    background: #f0f0f0;
  }
`;

const HeroContent = styled.div`
  max-width: 800px;
  padding: 0 20px;
`;

const HeroTitle = styled.h1`
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 20px;
  line-height: 1.2;
`;

const HeroSubtitle = styled.p`
  font-size: 18px;
  margin-bottom: 40px;
  opacity: 0.9;
  line-height: 1.5;
`;

const SearchContainer = styled.div`
  display: flex;
  max-width: 600px;
  margin: 0 auto;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
`;

const SearchInput = styled.input`
  flex: 1;
  padding: 15px 20px;
  border: none;
  font-size: 16px;
  outline: none;
  color: #333;

  &::placeholder {
    color: #999;
  }
`;

const SearchButton = styled.button`
  background: #333;
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #555;
  }
`;

const FeaturedSection = styled.section`
  padding: 80px 0;
  background: white;
`;

const FeaturedContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const FeaturedTitle = styled.h2`
  font-size: 36px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 50px;
  color: #333;
`;

const FeaturedNavigation = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 40px;
  overflow-x: auto;
  padding: 0 20px;
`;

const FeaturedNavButton = styled.button<{ active: boolean }>`
  background: ${props => props.active ? '#333' : 'transparent'};
  color: ${props => props.active ? 'white' : '#666'};
  border: 1px solid ${props => props.active ? '#333' : '#ddd'};
  padding: 12px 24px;
  border-radius: 25px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  white-space: nowrap;

  &:hover {
    background: #333;
    color: white;
    border-color: #333;
  }
`;

const FeaturedContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const FeaturedImageContainer = styled.div`
  position: relative;
  border-radius: 12px;
  overflow: hidden;
`;

const FeaturedImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
`;

const FeaturedInfo = styled.div`
  padding: 20px 0;
`;

const FeaturedLocation = styled.p`
  color: #666;
  font-size: 14px;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const FeaturedName = styled.h3`
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #333;
`;

const FeaturedDescription = styled.p`
  color: #666;
  line-height: 1.6;
  margin-bottom: 30px;
  font-size: 16px;
`;

const FeaturedReadMore = styled.button`
  background: transparent;
  border: none;
  color: #333;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: color 0.3s;

  &:hover {
    color: #007bff;
  }

  &:after {
    content: '→';
    transition: transform 0.3s;
  }

  &:hover:after {
    transform: translateX(4px);
  }
`;

const PropertiesSection = styled.section`
  padding: 80px 0;
  background: #f8f9fa;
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

const Home: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);
  const [currentFeatured, setCurrentFeatured] = useState(0);
  const [visibleProperties, setVisibleProperties] = useState(6);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const data = await getProperties();
        setProperties(data);
        setFeaturedProperties(data.slice(0, 5));
      } catch (error) {
        console.error('Error fetching properties:', error);
      }
    };

    fetchProperties();
  }, []);

  const loadMoreProperties = async () => {
    setLoading(true);
    setTimeout(() => {
      setVisibleProperties(prev => prev + 3);
      setLoading(false);
    }, 500);
  };

  return (
    <>
      <HeroSection>
        <Header>
          <Logo><HouseIcon size={20} color="#2d3748" /> Properties</Logo>
          <Navigation>
            <NavLink to="/apartments">APARTMENTS</NavLink>
          </Navigation>
          <AuthButtons>
            <SignUpButton>SIGN UP</SignUpButton>
            <LoginButton>LOG IN</LoginButton>
          </AuthButtons>
        </Header>

        <HeroContent>
          <HeroTitle>Your furnished apartment ready to move in</HeroTitle>
          <HeroSubtitle>
            Beautifully designed, fully furnished apartments in São Paulo, Rio de Janeiro, Brasília and Mexico City to make you feel at home
          </HeroSubtitle>
          <SearchContainer>
            <SearchInput placeholder="Choose a city" />
            <SearchButton>SEARCH</SearchButton>
          </SearchContainer>
        </HeroContent>
      </HeroSection>

      <FeaturedSection>
        <FeaturedContainer>
          <FeaturedTitle>Featured Properties</FeaturedTitle>
          
          <FeaturedNavigation>
            {featuredProperties.map((property, index) => (
              <FeaturedNavButton
                key={property.id}
                active={currentFeatured === index}
                onClick={() => setCurrentFeatured(index)}
              >
                {property.name}
              </FeaturedNavButton>
            ))}
          </FeaturedNavigation>

          {featuredProperties.length > 0 && (
            <FeaturedContent>
              <FeaturedImageContainer>
                 <FeaturedImage 
                   src={featuredProperties[currentFeatured]?.cover_photo_url || ''} 
                   alt={featuredProperties[currentFeatured]?.name || ''}
                 />
               </FeaturedImageContainer>
              
              <FeaturedInfo>
                <FeaturedLocation>
                  {featuredProperties[currentFeatured]?.city?.toUpperCase()} • {featuredProperties[currentFeatured]?.state?.toUpperCase()}
                </FeaturedLocation>
                <FeaturedName>{featuredProperties[currentFeatured]?.name}</FeaturedName>
                <FeaturedDescription>
                  {featuredProperties[currentFeatured]?.description || 
                   `Located in the heart of ${featuredProperties[currentFeatured]?.city}, ${featuredProperties[currentFeatured]?.name} combines comfort, leisure, and convenience. With a pool, beach tennis court, sauna, and gourmet space, the shared areas are perfect for relaxation and connection. Additionally, its proximity to restaurants, gyms, and offices makes this building ideal for those seeking quality of life in one of São Paulo's most vibrant neighborhoods.`}
                </FeaturedDescription>
                <FeaturedReadMore>Read more</FeaturedReadMore>
              </FeaturedInfo>
            </FeaturedContent>
          )}
        </FeaturedContainer>
      </FeaturedSection>

      <PropertiesSection>
        <PropertiesContainer>
          <PropertiesGrid>
            {properties.slice(0, visibleProperties).map((property) => (
              <PropertyCard key={property.id} to={`/property/${property.id}`}>
                <PropertyImage src={property.cover_photo_url || ''} alt={property.name || ''} />
                <PropertyInfo>
                  <PropertyName>{property.name}</PropertyName>
                  <PropertyLocation>{property.city}, {property.state}</PropertyLocation>
                  <PropertyDetails>
                    <span>{property.bedrooms} bed</span>
                    <span>{property.bathrooms} bath</span>
                    <span>{property.area}m²</span>
                  </PropertyDetails>
                  <PropertyPrice>R$ {property.price?.toLocaleString()}/month</PropertyPrice>
                </PropertyInfo>
              </PropertyCard>
            ))}
          </PropertiesGrid>

          {visibleProperties < properties.length && (
            <LoadMoreButton 
              onClick={loadMoreProperties} 
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Load More'}
            </LoadMoreButton>
          )}
        </PropertiesContainer>
      </PropertiesSection>
    </>
  );
};

export default Home;