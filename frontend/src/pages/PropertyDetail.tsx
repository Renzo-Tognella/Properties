import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link, useParams } from 'react-router-dom';
import HouseIcon from '../components/HouseIcon';
import { Property } from '../types/Property';
import { getPropertyById } from '../services/api';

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

const Breadcrumb = styled.div`
  padding: 20px 40px;
  background: white;
  border-bottom: 1px solid #eee;
  font-size: 14px;
  color: #666;
`;

const BreadcrumbLink = styled(Link)`
  color: #666;
  text-decoration: none;
  
  &:hover {
    color: #333;
  }
`;

const MainContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;
`;

const LeftColumn = styled.div``;

const RightColumn = styled.div``;

const PropertyHeader = styled.div`
  background: white;
  padding: 30px;
  border-radius: 12px;
  margin-bottom: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const PropertyId = styled.div`
  background: #333;
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  display: inline-block;
  margin-bottom: 15px;
`;

const PropertyTitle = styled.h1`
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 10px;
  color: #333;
`;

const PropertySubtitle = styled.h2`
  font-size: 18px;
  color: #666;
  margin-bottom: 20px;
`;

const PropertyMeta = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
  font-size: 14px;
  color: #666;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

const ImageGallery = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
`;

const MainImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
`;

const ThumbnailContainer = styled.div`
  display: flex;
  gap: 10px;
  padding: 20px;
  overflow-x: auto;
`;

const Thumbnail = styled.img<{ active: boolean }>`
  width: 80px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
  cursor: pointer;
  border: 2px solid ${props => props.active ? '#333' : 'transparent'};
  transition: border 0.3s;

  &:hover {
    border-color: #666;
  }
`;

const Description = styled.div`
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const DescriptionTitle = styled.h3`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #333;
`;

const DescriptionText = styled.p`
  line-height: 1.6;
  color: #666;
  font-size: 16px;
`;

const BookingCard = styled.div`
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 20px;
`;

const Price = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #333;
  margin-bottom: 10px;
`;

const PriceSubtext = styled.div`
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
`;

const AvailabilityBadge = styled.div`
  background: #28a745;
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  display: inline-block;
  margin-bottom: 20px;
`;

const SuggestionBadge = styled.div`
  background: #28a745;
  color: white;
  padding: 12px 20px;
  border-radius: 25px;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
`;

const BookingActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const ReserveButton = styled.button`
  background: #333;
  color: white;
  border: none;
  padding: 15px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #555;
  }
`;

const ContactButton = styled.button`
  background: transparent;
  color: #333;
  border: 1px solid #333;
  padding: 15px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  &:hover {
    background: #333;
    color: white;
  }
`;

const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      if (!id) return;
      
      try {
        const data = await getPropertyById(parseInt(id));
        setProperty(data);
      } catch (error) {
        console.error('Erro ao carregar propriedade:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  if (loading) {
    return <Container>Carregando...</Container>;
  }

  if (!property) {
    return <Container>Propriedade não encontrada</Container>;
  }

  const images = property.photos_urls || [];
  const currentImage = images[currentImageIndex] || property.cover_photo_url;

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

      <Breadcrumb>
        <BreadcrumbLink to="/">São Paulo</BreadcrumbLink> &gt; {' '}
        <BreadcrumbLink to="/properties">Bela Vista</BreadcrumbLink> &gt; {' '}
        {property.address || property.name}
      </Breadcrumb>

      <MainContent>
        <LeftColumn>
          <PropertyHeader>
            <PropertyId>ID {property.id}</PropertyId>
            <PropertyTitle>{property.city} - {property.state}</PropertyTitle>
            <PropertySubtitle>{property.name}</PropertySubtitle>
            <PropertyMeta>
              <MetaItem>{property.bedrooms} Bed</MetaItem>
              <MetaItem>{property.bathrooms} Bath</MetaItem>
              <MetaItem>{property.area} sqm</MetaItem>
              <MetaItem>1 Parking slot</MetaItem>
            </PropertyMeta>
          </PropertyHeader>

          {images.length > 0 && (
            <ImageGallery>
              <MainImage 
                src={currentImage || '/placeholder.jpg'} 
                alt={property.name}
              />
              {images.length > 1 && (
                <ThumbnailContainer>
                  {images.map((imageUrl, index) => (
                    <Thumbnail
                      key={index}
                      src={imageUrl}
                      alt={`${property.name} - ${index + 1}`}
                      active={index === currentImageIndex}
                      onClick={() => setCurrentImageIndex(index)}
                    />
                  ))}
                </ThumbnailContainer>
              )}
            </ImageGallery>
          )}

          <Description>
            <DescriptionTitle>Description</DescriptionTitle>
            <DescriptionText>
              {property.description || `In between Av. Paulista and Praça da Sé, Bela Vista has a lot of charm with Rua Frei Caneca, Teatro Renault and Casarão do Belvedere. At Properties apartments you'll find modern and sophisticated furniture, an equipped kitchen with utensils, crockery, pans, cutlery and all appliances. In addition to Smart TV and Wi-Fi. When you wish to relax, Properties offers high quality mattresses, bed linen and towels. We take care of everything so that you can enjoy your stay and feel at home. *Parking upon availability and payment. *It is necessary to complete your facial registration to access this condominium.`}
            </DescriptionText>
          </Description>
        </LeftColumn>

        <RightColumn>
          <BookingCard>
            <Price>R$ {property.price?.toLocaleString('pt-BR')}/mo</Price>
            <PriceSubtext>Available Today</PriceSubtext>
            <AvailabilityBadge>Available Today</AvailabilityBadge>
            
            <SuggestionBadge>
              Our Suggestion
              <div style={{ marginLeft: 'auto', fontSize: '12px' }}>
                R$ {Math.floor((property.price || 0) * 0.8).toLocaleString('pt-BR')}/rent
              </div>
            </SuggestionBadge>

            <div style={{ textAlign: 'center', margin: '20px 0', fontSize: '18px', fontWeight: '600' }}>
              OR
            </div>

            <BookingActions>
              <ReserveButton>Choose your dates</ReserveButton>
            </BookingActions>

            <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#666' }}>
              or Contact us
            </div>
          </BookingCard>
        </RightColumn>
      </MainContent>
    </Container>
  );
};

export default PropertyDetail;