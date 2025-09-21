import React from 'react';
import styled from 'styled-components';
import { Property } from '../types/Property';

interface PropertyCardProps {
  property: Property;
}

const Card = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
`;

const PropertyImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
  
  ${Card}:hover & {
    transform: scale(1.05);
  }
`;

const PlaceholderImage = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 14px;
  font-weight: 500;
`;

const PhotoCount = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
`;

const Content = styled.div`
  padding: 16px;
`;

const PropertyName = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #2d3748;
  line-height: 1.4;
`;

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <Card>
      <ImageContainer>
        {property.cover_photo_url ? (
          <PropertyImage 
            src={`http://localhost:3001${property.cover_photo_url}`} 
            alt={property.name}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.nextElementSibling?.setAttribute('style', 'display: flex');
            }}
          />
        ) : (
          <PlaceholderImage>
            Sem foto disponível
          </PlaceholderImage>
        )}
        <PhotoCount>
          {property.photos_count} foto{property.photos_count !== 1 ? 's' : ''}
        </PhotoCount>
      </ImageContainer>
      
      <Content>
        <PropertyName>{property.name}</PropertyName>
      </Content>
    </Card>
  );
};

export default PropertyCard;