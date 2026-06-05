'use client'

import { useState, useEffect } from 'react'
import { Search, MapPin, Star, Award, Users, ThumbsUp, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ServiceCard } from '@/components/common/ServiceCard'
import { ArtisanCard } from '@/components/common/ArtisanCard'
import { ReviewCard } from '@/components/common/ReviewCard'
import { SearchBar } from '@/components/search/SearchBar'
import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  const [stats, setStats] = useState({
    artisans: 0,
    clients: 0,
    completedOrders: 0,
    satisfaction: 0
  })

  const popularServices = [
    { id: 1, name: 'كهربائي', icon: '⚡', slug: 'electricien' },
    { id: 2, name: 'سباك', icon: '💧', slug: 'plombier' },
    { id: 3, name: 'نجار', icon: '🪚', slug: 'menuisier' },
    { id: 4, name: 'دهان', icon: '🎨', slug: 'peintre' },
    { id: 5, name: 'حداد', icon: '🔧', slug: 'soudeur' },
    { id: 6, name: 'مصلح أجهزة', icon: '📺', slug: 'electromenager' },
  ]

  const topArtisans = [
    {
      id: 1,
      name: 'أحمد بن سالم',
      service: 'كهربائي محترف',
      rating: 4.9,
      reviews: 128,
      completedOrders: 342,
      image: '/images/artisan-1.jpg',
      verified: true
    },
    // Add more artisans
  ]

  const featuredReviews = [
    {
      id: 1,
      clientName: 'محمد رضا',
      rating: 5,
      comment: 'خدمة ممتازة وحرفي محترف جداً، أنجز العمل في الوقت المحدد وبجودة عالية.',
      artisanName: 'أحمد بن سالم',
      date: '2024-01-15'
    },
    // Add more reviews
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20">
          <div className="container mx-auto px-