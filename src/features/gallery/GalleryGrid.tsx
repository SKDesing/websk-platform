'use client';

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Heart, Download, Eye } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import type { GalleryItem } from '@/types/gallery';
import { GridLayout } from '@/components';

interface GalleryGridProps {
  items?: GalleryItem[];
  onLoadMore?: () => void;
}

const GalleryGrid: React.FC<GalleryGridProps> = ({ items = [], onLoadMore }) => {
  const [ref, inView] = useInView({ threshold: 0.5 });

  useEffect(() => {
    if (inView && onLoadMore) onLoadMore();
  }, [inView, onLoadMore]);

  return (
    <GridContainer>
      <GridLayout minItemWidth="280px" gap="lg">
        {items.map((item, index) => (
          <GridItem key={item.id} $delay={index * 0.05}>
            <ItemCard>
              <ImageContainer>
                <img src={item.thumbnail} alt={item.title} loading="lazy" />
                
                <Overlay>
                  <OverlayActions>
                    <IconButton><Heart size={20} /></IconButton>
                    <IconButton $primary><Download size={20} /></IconButton>
                  </OverlayActions>
                  
                  <Stats>
                    <Stat><Eye size={16} /><span>{item.views}</span></Stat>
                    <Stat><Heart size={16} /><span>{item.likes}</span></Stat>
                  </Stats>
                </Overlay>
              </ImageContainer>

              <ItemMeta>
                <ItemTitle>{item.title}</ItemTitle>
                <ItemAuthor>
                  <Avatar src={item.author?.avatar || '/favicon.ico'} />
                  <span>{item.author?.name || 'WEBSK'}</span>
                </ItemAuthor>
                <ItemTags>
                  {item.tags?.map(tag => <Tag key={tag}>{tag}</Tag>)}
                </ItemTags>
              </ItemMeta>
            </ItemCard>
          </GridItem>
        ))}
      </GridLayout>

      <LoadMoreTrigger ref={ref}>
        <Spinner />
      </LoadMoreTrigger>
    </GridContainer>
  );
};

const GridContainer = styled.div`
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 0 16px;
  }
`;

const GridItem = styled.div<{ $delay: number }>`
  animation: fadeInUp 0.6s ease-out ${props => props.$delay}s both;
  
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const ItemCard = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0,0,0,0.15);
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  overflow: hidden;
  border-radius: 8px;
  
  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }
  
  &:hover img {
    transform: scale(1.08);
  }
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.5) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 16px;
  
  ${ItemCard}:hover & {
    opacity: 1;
  }
`;

const OverlayActions = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
`;

const IconButton = styled.button<{ $primary?: boolean }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: ${props => props.$primary ? '#3B82F6' : 'rgba(255, 255, 255, 0.9)'};
  color: ${props => props.$primary ? 'white' : '#374151'};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    transform: scale(1.1);
  }
`;

const Stats = styled.div`
  display: flex;
  gap: 16px;
`;

const Stat = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: white;
  font-size: 14px;
  font-weight: 500;
`;

const ItemMeta = styled.div`
  padding: 16px;
`;

const ItemTitle = styled.h3`
  font-size: 15px;
  font-weight: 600;
  color: #1F2937;
  margin: 0 0 8px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ItemAuthor = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  
  span {
    font-size: 13px;
    color: #6B7280;
  }
`;

const Avatar = styled.img`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
`;

const ItemTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const Tag = styled.span`
  padding: 4px 8px;
  background: #F3F4F6;
  color: #6B7280;
  font-size: 11px;
  font-weight: 500;
  border-radius: 4px;
`;

const LoadMoreTrigger = styled.div`
  display: flex;
  justify-content: center;
  padding: 40px 0;
`;

const Spinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid #E5E7EB;
  border-top-color: #3B82F6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

export default GalleryGrid;