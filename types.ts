import React from 'react';

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: string;
  features: string[];
  status: 'available' | 'maintenance' | 'private';
}

export interface FeatureProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}