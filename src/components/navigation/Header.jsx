'use client';

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Search, Bell, User, Menu } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <HeaderContainer $isScrolled={isScrolled}>
      <HeaderInner>
        <Logo>
          <img src="/favicon.ico" alt="WEBSK" />
          <span>WEBSK</span>
        </Logo>

        <Navigation>
          <NavLink href="#projects">Projets</NavLink>
          <NavLink href="#services">Services</NavLink>
          <NavLink href="#about">À Propos</NavLink>
          <NavLink href="#pricing">Tarifs</NavLink>
        </Navigation>

        <SearchContainer>
          <Search size={20} />
          <SearchInput placeholder="Rechercher des projets..." />
        </SearchContainer>

        <UserActions>
          <IconButton><Bell size={20} /></IconButton>
          <IconButton><User size={20} /></IconButton>
          <CTAButton>Démarrer un Projet</CTAButton>
        </UserActions>

        <MobileMenuButton onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <Menu size={24} />
        </MobileMenuButton>
      </HeaderInner>
    </HeaderContainer>
  );
};

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: ${props => props.$isScrolled ? 'rgba(255, 255, 255, 0.98)' : 'white'};
  backdrop-filter: ${props => props.$isScrolled ? 'blur(10px)' : 'none'};
  box-shadow: ${props => props.$isScrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none'};
  transition: all 0.3s ease;
`;

const HeaderInner = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  height: 72px;
  display: flex;
  align-items: center;
  gap: 32px;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 700;
  font-size: 20px;
  color: #1F2937;
  
  img {
    height: 32px;
  }
`;

const Navigation = styled.nav`
  display: flex;
  gap: 8px;
  
  @media (max-width: 1024px) {
    display: none;
  }
`;

const NavLink = styled.a`
  padding: 12px 16px;
  color: #374151;
  font-weight: 500;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.2s ease;
  
  &:hover {
    background: #F3F4F6;
    color: #1F2937;
  }
`;

const SearchContainer = styled.div`
  flex: 1;
  max-width: 600px;
  display: flex;
  align-items: center;
  background: #F3F4F6;
  border-radius: 12px;
  padding: 0 16px;
  
  &:focus-within {
    background: white;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  svg {
    color: #9CA3AF;
  }
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  background: transparent;
  padding: 14px 12px;
  font-size: 15px;
  outline: none;
  
  &::placeholder {
    color: #9CA3AF;
  }
`;

const UserActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const IconButton = styled.button`
  width: 40px;
  height: 40px;
  border: none;
  background: transparent;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s ease;
  
  &:hover {
    background: #F3F4F6;
  }
`;

const CTAButton = styled.button`
  padding: 12px 24px;
  background: linear-gradient(135deg, #3B82F6 0%, #2563EB 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  width: 40px;
  height: 40px;
  border: none;
  background: transparent;
  cursor: pointer;
  
  @media (max-width: 1024px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

export default Header;