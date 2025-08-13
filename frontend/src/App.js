import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Separator } from './components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Navigation } from './components/ui/navigation-menu';
import { 
  Menu, 
  X, 
  Heart, 
  Users, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Star,
  Leaf,
  Mountain,
  Sun,
  Moon,
  User,
  BookOpen,
  Award,
  Globe
} from 'lucide-react';

// Header Component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'À propos', href: '/about' },
    { name: 'Cours', href: '/courses' },
    { name: 'Retraites', href: '/retreats' },
    { name: 'Formations', href: '/training' },
    { name: 'Bien-être', href: '/wellness' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-sage-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="https://customer-assets.emergentagent.com/job_zenflow-abidjan/artifacts/hcilzq85_logo%20abidjan%20yoga%20studio.png" 
              alt="Abidjan Yoga Studio" 
              className="h-12 w-auto"
            />
            <div className="hidden sm:block">
              <h1 className="text-xl font-serif font-bold text-sage-800">Abidjan Yoga Studio</h1>
              <p className="text-xs text-sage-600">Paix • Équilibre • Harmonie</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-sage-700 ${
                  location.pathname === item.href 
                    ? 'text-sage-800 border-b-2 border-gold-400 pb-1' 
                    : 'text-sage-600'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button className="bg-sage-600 hover:bg-sage-700 text-white px-6 py-2 rounded-full font-medium">
              Réserver un cours
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md text-sage-600 hover:text-sage-800 hover:bg-sage-100"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-sage-200">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm font-medium px-4 py-2 rounded-md transition-colors ${
                    location.pathname === item.href 
                      ? 'text-sage-800 bg-sage-100' 
                      : 'text-sage-600 hover:text-sage-800 hover:bg-sage-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-4 pt-4">
                <Button className="w-full bg-sage-600 hover:bg-sage-700 text-white rounded-full">
                  Réserver un cours
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

// Home Page Component
const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1554244933-d876deb6b2ff" 
            alt="Yoga en groupe" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-serif font-light mb-6 leading-tight">
            Trouvez votre 
            <span className="block text-gold-300 font-medium">équilibre intérieur</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light opacity-90 max-w-2xl mx-auto">
            Découvrez la paix et la sérénité à travers nos cours de yoga authentiques au cœur d'Abidjan
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/wellness">
              <Button size="lg" className="bg-sage-600 hover:bg-sage-700 text-white px-8 py-4 rounded-full text-lg font-medium">
                Commencer maintenant
              </Button>
            </Link>
            <Link to="/courses">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-sage-800 px-8 py-4 rounded-full text-lg font-medium">
                Découvrir nos cours
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-4">
              Pourquoi choisir notre studio ?
            </h2>
            <p className="text-lg text-sage-600 max-w-2xl mx-auto">
              Une approche holistique du bien-être dans un cadre paisible et inspirant
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-sage-600" />
                </div>
                <CardTitle className="text-xl font-serif text-sage-800">Communauté bienveillante</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sage-600 text-center">
                  Rejoignez une communauté diverse et accueillante où chacun peut s'épanouir à son rythme
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-sage-600" />
                </div>
                <CardTitle className="text-xl font-serif text-sage-800">Instructeurs certifiés</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sage-600 text-center">
                  Apprenez avec des professeurs expérimentés et passionnés, formés aux meilleures techniques
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-8 w-8 text-sage-600" />
                </div>
                <CardTitle className="text-xl font-serif text-sage-800">Approche holistique</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sage-600 text-center">
                  Intégrez corps, esprit et âme dans une pratique complète du yoga traditionnel
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Course Types Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-4">
              Nos cours de yoga
            </h2>
            <p className="text-lg text-sage-600 max-w-2xl mx-auto">
              Du débutant à l'expert, trouvez le cours qui vous correspond
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1622587133988-70349a7942c8" 
                  alt="Hatha Yoga" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <Badge className="absolute top-4 left-4 bg-sage-600 text-white">Débutant</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-serif text-sage-800">Hatha Yoga</CardTitle>
                <CardDescription className="text-sage-600">
                  Parfait pour débuter, ce yoga doux vous aide à découvrir les postures de base
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-gold-600 font-semibold">À partir de 15 000 FCFA</span>
                  <Link to="/courses">
                    <Button size="sm" className="bg-sage-600 hover:bg-sage-700 text-white rounded-full">
                      En savoir plus
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1651525764807-792769578760" 
                  alt="Vinyasa Flow" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <Badge className="absolute top-4 left-4 bg-gold-600 text-white">Intermédiaire</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-serif text-sage-800">Vinyasa Flow</CardTitle>
                <CardDescription className="text-sage-600">
                  Un enchaînement fluide de postures synchronisées avec la respiration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-gold-600 font-semibold">À partir de 18 000 FCFA</span>
                  <Link to="/courses">
                    <Button size="sm" className="bg-sage-600 hover:bg-sage-700 text-white rounded-full">
                      En savoir plus
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1728292257977-cc06b93e1c32" 
                  alt="Méditation" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <Badge className="absolute top-4 left-4 bg-sage-600 text-white">Tous niveaux</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-serif text-sage-800">Méditation</CardTitle>
                <CardDescription className="text-sage-600">
                  Développez votre paix intérieure et votre pleine conscience
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-gold-600 font-semibold">À partir de 12 000 FCFA</span>
                  <Link to="/courses">
                    <Button size="sm" className="bg-sage-600 hover:bg-sage-700 text-white rounded-full">
                      En savoir plus
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Studio Section */}
      <section className="py-20 bg-gradient-to-br from-sage-50 to-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-6">
                Notre espace sacré
              </h2>
              <p className="text-lg text-sage-600 mb-6">
                Situé au cœur d'Abidjan, notre studio offre un havre de paix loin de l'agitation urbaine. 
                Chaque détail a été pensé pour créer une atmosphère propice à la détente et à la méditation.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Sun className="h-5 w-5 text-gold-600 mr-3" />
                  <span className="text-sage-700">Lumière naturelle abondante</span>
                </div>
                <div className="flex items-center">
                  <Leaf className="h-5 w-5 text-sage-600 mr-3" />
                  <span className="text-sage-700">Plantes purifiantes d'air</span>
                </div>
                <div className="flex items-center">
                  <Mountain className="h-5 w-5 text-sage-600 mr-3" />
                  <span className="text-sage-700">Équipements de qualité premium</span>
                </div>
              </div>
              <Link to="/contact">
                <Button className="mt-8 bg-sage-600 hover:bg-sage-700 text-white px-8 py-3 rounded-full">
                  Visiter notre studio
                </Button>
              </Link>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1653656091426-fccb7d212f7a" 
                alt="Studio de yoga" 
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold-200 rounded-full opacity-60"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-sage-200 rounded-full opacity-60"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-4">
              Ce que disent nos élèves
            </h2>
            <p className="text-lg text-sage-600 max-w-2xl mx-auto">
              Découvrez l'expérience transformatrice de nos membres
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg bg-cream-50 hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-gold-500 fill-current" />
                  ))}
                </div>
                <CardTitle className="text-lg font-serif text-sage-800">Marie K.</CardTitle>
                <CardDescription className="text-sage-600">Membre depuis 2 ans</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sage-700 italic">
                  "Ce studio a transformé ma vie. L'atmosphère bienveillante et les cours de qualité 
                  m'ont aidée à retrouver confiance en moi."
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-cream-50 hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-gold-500 fill-current" />
                  ))}
                </div>
                <CardTitle className="text-lg font-serif text-sage-800">Kofi A.</CardTitle>
                <CardDescription className="text-sage-600">Nouveau membre</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sage-700 italic">
                  "Excellent accueil et professeurs très compétents. Je recommande vivement pour 
                  tous ceux qui cherchent à débuter le yoga."
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-cream-50 hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-gold-500 fill-current" />
                  ))}
                </div>
                <CardTitle className="text-lg font-serif text-sage-800">Fatou S.</CardTitle>
                <CardDescription className="text-sage-600">Membre depuis 3 ans</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sage-700 italic">
                  "Les retraites organisées par le studio sont magiques. Une vraie reconnexion 
                  avec soi-même dans un cadre exceptionnel."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-sage-600 to-sage-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
            Commencez votre voyage aujourd'hui
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Rejoignez notre communauté et découvrez les bienfaits du yoga dans un cadre exceptionnel
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/courses">
              <Button size="lg" className="bg-white text-sage-700 hover:bg-cream-50 px-8 py-4 rounded-full text-lg font-medium">
                Cours d'essai gratuit
              </Button>
            </Link>
            <Link to="/courses">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-sage-700 px-8 py-4 rounded-full text-lg font-medium">
                Voir les horaires
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-sage-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Studio Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src="https://customer-assets.emergentagent.com/job_zenflow-abidjan/artifacts/hcilzq85_logo%20abidjan%20yoga%20studio.png" 
                alt="Abidjan Yoga Studio" 
                className="h-10 w-auto filter brightness-0 invert"
              />
              <div>
                <h3 className="text-xl font-serif font-bold">Abidjan Yoga Studio</h3>
                <p className="text-sage-300 text-sm">Paix • Équilibre • Harmonie</p>
              </div>
            </div>
            <p className="text-sage-300 mb-6 max-w-md">
              Découvrez la paix intérieure et l'équilibre à travers nos cours de yoga authentiques 
              au cœur d'Abidjan. Rejoignez notre communauté bienveillante.
            </p>
            <div className="flex space-x-4">
              <Button size="sm" variant="outline" className="border-sage-600 text-sage-300 hover:bg-sage-700">
                <Globe className="h-4 w-4 mr-2" />
                Facebook
              </Button>
              <Button size="sm" variant="outline" className="border-sage-600 text-sage-300 hover:bg-sage-700">
                <Globe className="h-4 w-4 mr-2" />
                Instagram
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-sage-300 hover:text-white transition-colors">À propos</Link></li>
              <li><Link to="/courses" className="text-sage-300 hover:text-white transition-colors">Cours</Link></li>
              <li><Link to="/retreats" className="text-sage-300 hover:text-white transition-colors">Retraites</Link></li>
              <li><Link to="/training" className="text-sage-300 hover:text-white transition-colors">Formations</Link></li>
              <li><Link to="/wellness" className="text-sage-300 hover:text-white transition-colors">Bien-être</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 text-sage-400 mr-2" />
                <span className="text-sage-300 text-sm">Cocody, Abidjan</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 text-sage-400 mr-2" />
                <span className="text-sage-300 text-sm">+225 07 47 523 228</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 text-sage-400 mr-2" />
                <span className="text-sage-300 text-sm">support@abidjanyoga.com</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 text-sage-400 mr-2" />
                <span className="text-sage-300 text-sm">Lun-Sam: 6h-21h</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-sage-600" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sage-300 text-sm">© 2025 Abidjan Yoga Studio. Tous droits réservés.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-sage-300 hover:text-white text-sm transition-colors">
              Politique de confidentialité
            </Link>
            <Link to="/terms" className="text-sage-300 hover:text-white text-sm transition-colors">
              Conditions d'utilisation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Simple page components (placeholder for now)
const AboutPage = () => (
  <div className="pt-24 min-h-screen bg-cream-50">
    {/* Hero Section */}
    <section className="relative py-20 bg-gradient-to-br from-sage-50 to-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-serif font-light text-sage-800 mb-6">
              Notre univers
            </h1>
            <p className="text-xl text-sage-600 mb-6 leading-relaxed">
              Au cœur d'Abidjan, Abidjan Yoga Studio est bien plus qu'un simple espace de pratique. 
              C'est un sanctuaire dédié à l'épanouissement personnel, où tradition millénaire 
              et modernité africaine se rencontrent harmonieusement.
            </p>
            <p className="text-lg text-sage-600 mb-8">
              Depuis notre création, nous sommes devenus le point de référence pour tous ceux 
              qui cherchent l'équilibre entre corps, esprit et âme dans un environnement 
              authentiquement ivoirien et profondément bienveillant.
            </p>
            <div className="flex items-center space-x-8">
              <div>
                <div className="text-3xl font-serif font-bold text-sage-800">50+</div>
                <div className="text-sm text-sage-600">Vies transformées</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-sage-800">2</div>
                <div className="text-sm text-sage-600">Ans d'excellence</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-sage-800">15+</div>
                <div className="text-sm text-sage-600">Types de cours</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773" 
              alt="Méditation paisible" 
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold-200 rounded-full opacity-60"></div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-sage-200 rounded-full opacity-60"></div>
          </div>
        </div>
      </div>
    </section>

    {/* Mission & Values Section */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-4">
            Notre vision du yoga
          </h2>
          <p className="text-lg text-sage-600 max-w-3xl mx-auto">
            Nous cultivons un art de vivre qui honore la sagesse ancestrale tout en 
            répondant aux défis de la vie contemporaine à Abidjan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="border-none shadow-lg bg-sage-50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-sage-600 to-sage-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800">Excellence & Passion</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sage-600 text-center">
                Chaque cours est dispensé avec excellence et passion, dans le respect de 
                votre parcours unique vers l'éveil personnel et spirituel.
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-sage-50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Mountain className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800">Sagesse Ancestrale</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sage-600 text-center">
                Nous puisons dans les enseignements millénaires du yoga pour apporter 
                guérison, équilibre et transformation dans votre quotidien.
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-sage-50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-sage-600 to-sage-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Users className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800">Famille Spirituelle</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sage-600 text-center">
                Au-delà des cours, nous créons une véritable famille où chaque membre 
                soutient et inspire les autres dans leur quête de bien-être.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    {/* Enhanced Instructors Section */}
    <section className="py-20 bg-gradient-to-br from-cream-50 to-sage-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gold-200 rounded-full opacity-20"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-sage-200 rounded-full opacity-20"></div>
      <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-gold-300 rounded-full opacity-15"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-6">
            Nos maîtres spirituels
          </h2>
          <p className="text-xl text-sage-600 max-w-3xl mx-auto leading-relaxed">
            Rencontrez les âmes lumineuses qui guident votre voyage vers l'éveil. 
            Chacun apporte sa propre essence et sa sagesse unique à notre communauté sacrée.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Instructor 1 - Enhanced Card */}
          <div className="group relative">
            <Card className="border-none shadow-2xl bg-white hover:shadow-3xl transition-all duration-700 transform hover:-translate-y-4 overflow-hidden">
              {/* Image with advanced hover effect */}
              <div className="relative h-80 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1554244933-d876deb6b2ff" 
                  alt="Marie Kouassi" 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                
                {/* Floating quote */}
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <p className="text-sm italic font-light">"Le yoga est un retour à l'essence de soi"</p>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-12 h-12 border-2 border-gold-300 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              </div>
              
              <CardHeader className="p-6 text-center">
                <CardTitle className="text-2xl font-serif text-sage-800 mb-2">Marie Kouassi</CardTitle>
                <CardDescription className="text-sage-600 font-medium">Fondatrice & Maître Instructrice</CardDescription>
                <div className="w-16 h-0.5 bg-gradient-to-r from-sage-400 to-gold-400 mx-auto mt-3"></div>
              </CardHeader>
              
              <CardContent className="px-6 pb-6">
                <p className="text-sage-600 mb-6 text-center leading-relaxed">
                  Avec plus de 15 ans de pratique et d'enseignement, Marie incarne la sagesse 
                  du yoga traditionnel. Sa présence apaisante guide chaque élève vers sa vérité intérieure.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Badge className="bg-gradient-to-r from-sage-100 to-sage-200 text-sage-700 border-sage-300">Hatha Yoga</Badge>
                  <Badge className="bg-gradient-to-r from-gold-100 to-gold-200 text-gold-700 border-gold-300">Méditation</Badge>
                  <Badge className="bg-gradient-to-r from-sage-100 to-sage-200 text-sage-700 border-sage-300">Pranayama</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Instructor 2 - Enhanced Card */}
          <div className="group relative">
            <Card className="border-none shadow-2xl bg-white hover:shadow-3xl transition-all duration-700 transform hover:-translate-y-4 overflow-hidden">
              <div className="relative h-80 overflow-hidden">
                <img 
                  src="https://customer-assets.emergentagent.com/job_zenflow-abidjan/artifacts/92s18mv5_WhatsApp%20Image%202025-08-12%20at%209.40.28%20PM%20%281%29.jpeg" 
                  alt="Othniel Bamba" 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <p className="text-sm italic font-light">"Le mouvement est méditation en action"</p>
                </div>
                
                <div className="absolute top-4 right-4 w-12 h-12 border-2 border-gold-300 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              </div>
              
              <CardHeader className="p-6 text-center">
                <CardTitle className="text-2xl font-serif text-sage-800 mb-2">Othniel Bamba</CardTitle>
                <CardDescription className="text-sage-600 font-medium">Maître du Mouvement Conscient</CardDescription>
                <div className="w-16 h-0.5 bg-gradient-to-r from-sage-400 to-gold-400 mx-auto mt-3"></div>
              </CardHeader>
              
              <CardContent className="px-6 pb-6">
                <p className="text-sage-600 mb-6 text-center leading-relaxed">
                  Othniel transforme chaque séance en danse sacrée. Son énergie vibrante et sa 
                  technique parfaite éveillent la force intérieure et la grâce naturelle.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Badge className="bg-gradient-to-r from-sage-100 to-sage-200 text-sage-700 border-sage-300">Vinyasa Flow</Badge>
                  <Badge className="bg-gradient-to-r from-gold-100 to-gold-200 text-gold-700 border-gold-300">Power Yoga</Badge>
                  <Badge className="bg-gradient-to-r from-sage-100 to-sage-200 text-sage-700 border-sage-300">Ashtanga</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Instructor 3 - Enhanced Card */}
          <div className="group relative">
            <Card className="border-none shadow-2xl bg-white hover:shadow-3xl transition-all duration-700 transform hover:-translate-y-4 overflow-hidden">
              <div className="relative h-80 overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg" 
                  alt="Kady Kouyate" 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <p className="text-sm italic font-light">"Dans le silence, l'âme trouve sa voix"</p>
                </div>
                
                <div className="absolute top-4 right-4 w-12 h-12 border-2 border-gold-300 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              </div>
              
              <CardHeader className="p-6 text-center">
                <CardTitle className="text-2xl font-serif text-sage-800 mb-2">Kady Kouyate</CardTitle>
                <CardDescription className="text-sage-600 font-medium">Gardienne de la Sérénité</CardDescription>
                <div className="w-16 h-0.5 bg-gradient-to-r from-sage-400 to-gold-400 mx-auto mt-3"></div>
              </CardHeader>
              
              <CardContent className="px-6 pb-6">
                <p className="text-sage-600 mb-6 text-center leading-relaxed">
                  Kady guide vers les profondeurs de l'être intérieur. Sa voix douce et sa 
                  présence paisible ouvrent les portes de la méditation et de la guérison spirituelle.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Badge className="bg-gradient-to-r from-sage-100 to-sage-200 text-sage-700 border-sage-300">Méditation</Badge>
                  <Badge className="bg-gradient-to-r from-gold-100 to-gold-200 text-gold-700 border-gold-300">Yoga Nidra</Badge>
                  <Badge className="bg-gradient-to-r from-sage-100 to-sage-200 text-sage-700 border-sage-300">Reiki</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>

    {/* Philosophy Section */}
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-8">
          L'essence de notre enseignement
        </h2>
        <div className="prose prose-lg mx-auto text-sage-600">
          <p className="text-xl leading-relaxed mb-6">
            "À Abidjan Yoga Studio, nous croyons que le yoga est bien plus qu'une pratique physique. 
            C'est un art de vivre qui révèle la beauté et la force qui sommeillent en chacun de nous."
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Notre approche unique mélange harmonieusement les traditions ancestrales du yoga 
            avec la richesse culturelle ivoirienne. Nous créons un pont entre l'Orient et l'Afrique, 
            offrant à nos élèves une expérience authentique et profondément transformatrice.
          </p>
          <p className="text-lg leading-relaxed">
            Dans notre espace sacré, chaque respiration devient une prière, chaque mouvement 
            une célébration de la vie. Nous honorons votre parcours unique tout en vous 
            connectant à la sagesse universelle qui unit tous les êtres.
          </p>
        </div>
      </div>
    </section>

    {/* Call to Action */}
    <section className="py-20 bg-gradient-to-r from-sage-600 via-sage-700 to-sage-800 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-24 h-24 border border-white rounded-full"></div>
        <div className="absolute top-20 right-20 w-16 h-16 border border-white rounded-full"></div>
        <div className="absolute bottom-10 left-1/3 w-20 h-20 border border-white rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-12 h-12 border border-white rounded-full"></div>
      </div>
      
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
          Votre transformation commence ici
        </h2>
        <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Rejoignez notre famille spirituelle et découvrez la version la plus authentique et 
          épanouie de vous-même. Votre voyage vers l'harmonie intérieure vous attend.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-sage-700 hover:bg-cream-50 px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300">
            Commencer mon voyage
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-sage-700 px-8 py-4 rounded-full text-lg font-medium transition-all duration-300">
            Rencontrer l'équipe
          </Button>
        </div>
      </div>
    </section>
  </div>
);

const CoursesPage = () => (
  <div className="pt-24 min-h-screen bg-cream-50">
    {/* Hero Section */}
    <section className="relative py-20 bg-gradient-to-br from-sage-50 to-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-light text-sage-800 mb-6">
            Nos cours de yoga
          </h1>
          <p className="text-2xl md:text-3xl font-serif font-light text-gold-600 mb-6">
            Un yoga pour chaque corps, chaque esprit, chaque journée
          </p>
          <p className="text-xl text-sage-600 max-w-4xl mx-auto leading-relaxed">
            Chez Abidjan Yoga Studio, nous croyons que chaque personne a des besoins uniques. 
            C'est pourquoi nous proposons une variété de styles de yoga adaptés à tous les niveaux — 
            du débutant complet au pratiquant expérimenté.
          </p>
        </div>
      </div>
    </section>

    {/* Yoga Styles Section */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-4">
            Nos styles de yoga
          </h2>
          <p className="text-lg text-sage-600 max-w-2xl mx-auto">
            Découvrez notre gamme complète de cours conçus pour nourrir votre corps et votre esprit
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Hatha Yoga */}
          <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1622587133988-70349a7942c8" 
                alt="Hatha Yoga" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 to-transparent"></div>
              <Badge className="absolute top-4 left-4 bg-sage-600 text-white">Débutant</Badge>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-serif font-semibold">Hatha Yoga</h3>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-sage-600 leading-relaxed mb-4">
                Une pratique douce et progressive, idéale pour apprendre les postures de base 
                et améliorer sa respiration.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold-600 font-semibold">À partir de 8 000 FCFA</span>
                <Link to="/contact">
                  <Button size="sm" className="bg-sage-600 hover:bg-sage-700 text-white rounded-full">
                    Réserver
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Vinyasa Yoga */}
          <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1651525764807-792769578760" 
                alt="Vinyasa Yoga" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 to-transparent"></div>
              <Badge className="absolute top-4 left-4 bg-gold-600 text-white">Intermédiaire</Badge>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-serif font-semibold">Vinyasa Yoga</h3>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-sage-600 leading-relaxed mb-4">
                Un enchaînement fluide de mouvements synchronisés avec la respiration, 
                pour renforcer le corps et calmer l'esprit.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold-600 font-semibold">À partir de 8 000 FCFA</span>
                <Link to="/contact">
                  <Button size="sm" className="bg-sage-600 hover:bg-sage-700 text-white rounded-full">
                    Réserver
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Yin Yoga */}
          <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1612991977455-7bf9e67d899c" 
                alt="Yin Yoga" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 to-transparent"></div>
              <Badge className="absolute top-4 left-4 bg-sage-600 text-white">Tous niveaux</Badge>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-serif font-semibold">Yin Yoga</h3>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-sage-600 leading-relaxed mb-4">
                Des postures tenues plus longtemps pour étirer en profondeur les muscles 
                et libérer les tensions.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold-600 font-semibold">À partir de 8 000 FCFA</span>
                <Link to="/contact">
                  <Button size="sm" className="bg-sage-600 hover:bg-sage-700 text-white rounded-full">
                    Réserver
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Yoga Doux & Relaxation */}
          <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/7077815/pexels-photo-7077815.jpeg" 
                alt="Yoga Doux" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 to-transparent"></div>
              <Badge className="absolute top-4 left-4 bg-cream-600 text-white">Débutant</Badge>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-serif font-semibold">Yoga Doux & Relaxation</h3>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-sage-600 leading-relaxed mb-4">
                Parfait pour relâcher le stress et favoriser la récupération physique et mentale.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold-600 font-semibold">À partir de 8 000 FCFA</span>
                <Link to="/contact">
                  <Button size="sm" className="bg-sage-600 hover:bg-sage-700 text-white rounded-full">
                    Réserver
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Méditation & Pranayama */}
          <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1728292257977-cc06b93e1c32" 
                alt="Méditation" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 to-transparent"></div>
              <Badge className="absolute top-4 left-4 bg-gold-600 text-white">Tous niveaux</Badge>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-serif font-semibold">Méditation & Pranayama</h3>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-sage-600 leading-relaxed mb-4">
                Techniques de respiration et de pleine conscience pour retrouver la clarté et la sérénité.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold-600 font-semibold">À partir de 8 000 FCFA</span>
                <Link to="/contact">
                  <Button size="sm" className="bg-sage-600 hover:bg-sage-700 text-white rounded-full">
                    Réserver
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    {/* Levels Section */}
    <section className="py-20 bg-gradient-to-br from-cream-50 to-sage-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-4">
            Nos niveaux
          </h2>
          <p className="text-lg text-sage-600 max-w-2xl mx-auto">
            Quel que soit votre niveau, nous avons le cours parfait pour vous accompagner dans votre évolution
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-sage-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <User className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl font-serif text-sage-800">Débutant</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Idéal pour découvrir le yoga, apprendre les bases et développer la confiance. 
                Nous vous guidons pas à pas dans votre première expérience du yoga.
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Star className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl font-serif text-sage-800">Intermédiaire</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Pour approfondir sa pratique et explorer de nouvelles postures et techniques. 
                Perfectionnez votre alignement et votre force intérieure.
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-sage-600 to-sage-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Award className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl font-serif text-sage-800">Avancé</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Pour les pratiquants souhaitant relever de nouveaux défis physiques et mentaux. 
                Explorez les postures avancées et la méditation profonde.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    {/* Schedule & Booking Section */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-6">
              Horaires et réservations
            </h2>
            <p className="text-lg text-sage-600 mb-6 leading-relaxed">
              Nous proposons des cours en matinée, après-midi et soirée, en semaine comme le week-end. 
              Vous pouvez consulter notre planning en ligne et réserver directement votre place.
            </p>
            <p className="text-lg text-sage-600 mb-8 leading-relaxed">
              Les cours sont disponibles en présentiel au studio et en ligne via Zoom.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-sage-600 mr-3" />
                <span className="text-sage-700">Cours matinaux : 7h00 - 9h00</span>
              </div>
              <div className="flex items-center">
                <Sun className="h-5 w-5 text-gold-600 mr-3" />
                <span className="text-sage-700">Cours après-midi : 12h00 - 14h00</span>
              </div>
              <div className="flex items-center">
                <Moon className="h-5 w-5 text-sage-600 mr-3" />
                <span className="text-sage-700">Cours soirée : 18h00 - 20h00</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1653656091426-fccb7d212f7a" 
              alt="Planning des cours" 
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold-200 rounded-full opacity-60"></div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-sage-200 rounded-full opacity-60"></div>
          </div>
        </div>
      </div>
    </section>

    {/* Pricing Section */}
    <section className="py-20 bg-gradient-to-br from-sage-50 to-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-4">
            Nos tarifs
          </h2>
          <p className="text-lg text-sage-600 max-w-2xl mx-auto">
            Des formules flexibles pour s'adapter à votre rythme et votre budget
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Single Session */}
          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2 text-center">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-serif text-sage-800 mb-2">Séance unique</CardTitle>
              <div className="text-4xl font-bold text-gold-600 mb-2">8 000</div>
              <div className="text-sage-600">FCFA</div>
            </CardHeader>
            <CardContent>
              <p className="text-sage-600 mb-6">Parfait pour essayer nos cours et découvrir notre approche du yoga</p>
              <Button className="w-full bg-sage-600 hover:bg-sage-700 text-white rounded-full py-3">
                Réserver maintenant
              </Button>
            </CardContent>
          </Card>

          {/* 5 Sessions Card */}
          <Card className="border-none shadow-xl bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-gold-500 to-gold-600 text-white py-2 text-sm font-medium">
              PLUS POPULAIRE
            </div>
            <CardHeader className="pb-4 pt-8">
              <CardTitle className="text-2xl font-serif text-sage-800 mb-2">Carte de 5 cours</CardTitle>
              <div className="text-4xl font-bold text-gold-600 mb-2">35 000</div>
              <div className="text-sage-600">FCFA</div>
              <div className="text-sm text-sage-500">7 000 FCFA / cours</div>
            </CardHeader>
            <CardContent>
              <p className="text-sage-600 mb-6">Économisez 5 000 FCFA et bénéficiez d'une plus grande flexibilité</p>
              <Button className="w-full bg-gold-600 hover:bg-gold-700 text-white rounded-full py-3">
                Acheter la carte
              </Button>
            </CardContent>
          </Card>

          {/* Monthly Unlimited */}
          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2 text-center">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-serif text-sage-800 mb-2">Abonnement mensuel</CardTitle>
              <div className="text-4xl font-bold text-gold-600 mb-2">60 000</div>
              <div className="text-sage-600">FCFA</div>
              <div className="text-sm text-sage-500">Illimité</div>
            </CardHeader>
            <CardContent>
              <p className="text-sage-600 mb-6">Accès illimité à tous nos cours, la liberté de pratiquer quand vous voulez</p>
              <Button className="w-full bg-sage-600 hover:bg-sage-700 text-white rounded-full py-3">
                S'abonner
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-sage-600 text-lg">
            Des tarifs spéciaux sont proposés pour les étudiants et les familles.
          </p>
          <Button variant="outline" className="mt-4 border-sage-600 text-sage-600 hover:bg-sage-600 hover:text-white rounded-full px-8">
            Voir les tarifs spéciaux
          </Button>
        </div>
      </div>
    </section>

    {/* Call to Action */}
    <section className="py-20 bg-gradient-to-r from-sage-600 via-sage-700 to-sage-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-24 h-24 border border-white rounded-full"></div>
        <div className="absolute top-20 right-20 w-16 h-16 border border-white rounded-full"></div>
        <div className="absolute bottom-10 left-1/3 w-20 h-20 border border-white rounded-full"></div>
      </div>
      
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
          Prêt à commencer votre voyage ?
        </h2>
        <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Rejoignez-nous pour votre premier cours et découvrez comment le yoga peut 
          transformer votre quotidien. Votre corps et votre esprit vous remercieront.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-sage-700 hover:bg-cream-50 px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300">
            Réserver mon premier cours
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-sage-700 px-8 py-4 rounded-full text-lg font-medium transition-all duration-300">
            Voir le planning
          </Button>
        </div>
      </div>
    </section>
  </div>
);

const RetreatsPage = () => (
  <div className="pt-24 min-h-screen bg-cream-50">
    {/* Hero Section */}
    <section className="relative py-20 bg-gradient-to-br from-sage-50 to-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-light text-sage-800 mb-6">
            Retraites & Événements
          </h1>
          <p className="text-2xl md:text-3xl font-serif font-light text-gold-600 mb-6">
            Des expériences uniques pour nourrir le corps et l'esprit
          </p>
          <p className="text-xl text-sage-600 max-w-4xl mx-auto leading-relaxed">
            Chez Abidjan Yoga Studio, nous aimons créer des moments hors du quotidien pour 
            approfondir la pratique du yoga, se ressourcer et rencontrer une communauté inspirante. 
            Nos retraites et événements sont ouverts à tous, que vous soyez débutant ou pratiquant avancé.
          </p>
        </div>
      </div>
    </section>

    {/* Wellbeing Retreats Section */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-6">
              Nos retraites bien-être
            </h2>
            <p className="text-xl text-sage-600 mb-8 leading-relaxed">
              Offrez-vous une parenthèse loin du stress quotidien.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <Calendar className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800 mb-2">Durée</h3>
                  <p className="text-sage-600">De 1 à 7 jours</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800 mb-2">Lieu</h3>
                  <p className="text-sage-600">
                    Environnements calmes et inspirants (plages, nature, hôtels de charme 
                    en Côte d'Ivoire et à l'étranger)
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <BookOpen className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800 mb-2">Programme</h3>
                  <p className="text-sage-600">
                    Séances de yoga matin et soir, méditation, ateliers thématiques 
                    (respiration, alignement, nutrition saine), moments de détente et découvertes locales
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Heart className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800 mb-2">Objectifs</h3>
                  <p className="text-sage-600">
                    Se reconnecter à soi, libérer les tensions, retrouver l'énergie et la paix intérieure
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1545205597-3d9d02c29597" 
              alt="Retraite yoga plage" 
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold-200 rounded-full opacity-60"></div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-sage-200 rounded-full opacity-60"></div>
          </div>
        </div>
      </div>
    </section>

    {/* Special Events Section */}
    <section className="py-20 bg-gradient-to-br from-cream-50 to-sage-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-6">
            Nos événements spéciaux
          </h2>
          <p className="text-xl text-sage-600 max-w-3xl mx-auto leading-relaxed">
            Tout au long de l'année, nous organisons des rencontres et ateliers pour enrichir votre pratique
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-sage-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Users className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800 text-center">Ateliers de perfectionnement</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Postures spécifiques, transitions, pranayama
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Sun className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800 text-center">Journées bien-être</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Yoga, méditation, massages, brunchs sains
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-sage-600 to-sage-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800 text-center">Cours caritatifs</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Événements pour soutenir des causes locales
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-600 to-gold-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Award className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800 text-center">Masterclass</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Avec des enseignants invités internationaux
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    {/* Upcoming Events Section */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-4">
            Prochains rendez-vous
          </h2>
          <p className="text-lg text-sage-600 max-w-2xl mx-auto">
            Ne manquez pas nos événements à venir pour vivre des expériences transformatrices
          </p>
        </div>

        <div className="space-y-8">
          {/* Event 1 - Grand-Bassam Retreat */}
          <Card className="border-none shadow-xl bg-gradient-to-r from-sage-50 to-cream-50 hover:shadow-2xl transition-all duration-500 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <img 
                  src="https://images.unsplash.com/photo-1554244933-d876deb6b2ff" 
                  alt="Retraite Grand-Bassam" 
                  className="w-full h-64 lg:h-full object-cover"
                />
              </div>
              <div className="lg:col-span-2 p-6">
                <div className="flex items-center mb-4">
                  <Calendar className="h-5 w-5 text-gold-600 mr-2" />
                  <Badge className="bg-gold-100 text-gold-700 text-sm">15-17 Novembre 2025</Badge>
                </div>
                <h3 className="text-2xl font-serif font-semibold text-sage-800 mb-3">
                  📅 Retraite Yoga & Nature – Grand-Bassam
                </h3>
                <p className="text-sage-600 leading-relaxed mb-4">
                  Du 15 au 17 novembre 2025 – 3 jours pour respirer, étirer et rayonner au bord de l'océan.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 text-sage-600 mr-1" />
                    <span className="text-sage-600 text-sm">Grand-Bassam, Côte d'Ivoire</span>
                  </div>
                  <Button className="bg-sage-600 hover:bg-sage-700 text-white rounded-full px-6">
                    Réserver
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Event 2 - Vinyasa Workshop */}
          <Card className="border-none shadow-xl bg-gradient-to-r from-cream-50 to-sage-50 hover:shadow-2xl transition-all duration-500 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <img 
                  src="https://images.unsplash.com/photo-1612991977455-7bf9e67d899c" 
                  alt="Atelier Vinyasa Flow" 
                  className="w-full h-64 lg:h-full object-cover"
                />
              </div>
              <div className="lg:col-span-2 p-6">
                <div className="flex items-center mb-4">
                  <Calendar className="h-5 w-5 text-gold-600 mr-2" />
                  <Badge className="bg-gold-100 text-gold-700 text-sm">5 Octobre 2025</Badge>
                </div>
                <h3 className="text-2xl font-serif font-semibold text-sage-800 mb-3">
                  📅 Atelier Vinyasa Flow Intensif
                </h3>
                <p className="text-sage-600 leading-relaxed mb-4">
                  Le 5 octobre 2025 – Approfondissez vos enchaînements et votre respiration.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 text-sage-600 mr-1" />
                    <span className="text-sage-600 text-sm">1 journée intensive</span>
                  </div>
                  <Button className="bg-sage-600 hover:bg-sage-700 text-white rounded-full px-6">
                    Réserver
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Event 3 - Sunset Yoga */}
          <Card className="border-none shadow-xl bg-gradient-to-r from-sage-50 to-cream-50 hover:shadow-2xl transition-all duration-500 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <img 
                  src="https://images.unsplash.com/photo-1529693662653-9d480530a697" 
                  alt="Yoga coucher du soleil" 
                  className="w-full h-64 lg:h-full object-cover"
                />
              </div>
              <div className="lg:col-span-2 p-6">
                <div className="flex items-center mb-4">
                  <Calendar className="h-5 w-5 text-gold-600 mr-2" />
                  <Badge className="bg-gold-100 text-gold-700 text-sm">28 Septembre 2025</Badge>
                </div>
                <h3 className="text-2xl font-serif font-semibold text-sage-800 mb-3">
                  📅 Yoga au coucher du soleil – Abidjan Plateau
                </h3>
                <p className="text-sage-600 leading-relaxed mb-4">
                  Le 28 septembre 2025 – Séance spéciale en plein air avec vue sur la lagune.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 text-sage-600 mr-1" />
                    <span className="text-sage-600 text-sm">Plateau, Abidjan</span>
                  </div>
                  <Button className="bg-sage-600 hover:bg-sage-700 text-white rounded-full px-6">
                    Réserver
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>

    {/* Booking Info Section */}
    <section className="py-20 bg-gradient-to-br from-sage-50 to-cream-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-6">
          Réservation
        </h2>
        <p className="text-xl text-sage-600 mb-8 leading-relaxed">
          Les places sont limitées pour garantir un accompagnement personnalisé.
        </p>
        <p className="text-lg text-sage-600 mb-8">
          ➡ Consultez notre calendrier complet et réservez votre place dès aujourd'hui.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-sage-600 hover:bg-sage-700 text-white px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300">
            Voir le calendrier complet
          </Button>
          <Button size="lg" variant="outline" className="border-sage-600 text-sage-600 hover:bg-sage-600 hover:text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-300">
            Nous contacter
          </Button>
        </div>
      </div>
    </section>

    {/* Call to Action */}
    <section className="py-20 bg-gradient-to-r from-sage-600 via-sage-700 to-sage-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-24 h-24 border border-white rounded-full"></div>
        <div className="absolute top-20 right-20 w-16 h-16 border border-white rounded-full"></div>
        <div className="absolute bottom-10 left-1/3 w-20 h-20 border border-white rounded-full"></div>
      </div>
      
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
          Créons ensemble des souvenirs inoubliables
        </h2>
        <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Rejoignez-nous pour des expériences transformatrices qui nourriront votre âme 
          et créeront des liens durables avec une communauté bienveillante.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-sage-700 hover:bg-cream-50 px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300">
            Découvrir nos retraites
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-sage-700 px-8 py-4 rounded-full text-lg font-medium transition-all duration-300">
            S'inscrire à un événement
          </Button>
        </div>
      </div>
    </section>
  </div>
);

const TrainingPage = () => (
  <div className="pt-24 min-h-screen bg-cream-50">
    {/* Hero Section */}
    <section className="relative py-20 bg-gradient-to-br from-sage-50 to-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-light text-sage-800 mb-6">
            Formation de Professeurs de Yoga
          </h1>
          <p className="text-2xl md:text-3xl font-serif font-light text-gold-600 mb-6">
            Transformez votre passion en vocation
          </p>
          <p className="text-xl text-sage-600 max-w-4xl mx-auto leading-relaxed">
            Notre programme de formation de professeurs de yoga est conçu pour ceux qui souhaitent 
            approfondir leur pratique, comprendre la philosophie du yoga et partager cet art ancestral avec le monde. 
            Que vous envisagiez d'enseigner ou simplement d'élever votre pratique à un nouveau niveau, 
            cette formation vous offre un parcours complet et transformateur.
          </p>
        </div>
      </div>
    </section>

    {/* Program Overview Section */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-6">
              Notre programme
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <Clock className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800 mb-2">Durée</h3>
                  <p className="text-sage-600">200 heures (certification internationale Yoga Alliance)</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <BookOpen className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800 mb-2">Format</h3>
                  <p className="text-sage-600">En présentiel au studio et modules en ligne</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Award className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800 mb-2">Certification</h3>
                  <p className="text-sage-600">Reconnue internationalement par Yoga Alliance</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1554244933-d876deb6b2ff" 
              alt="Formation yoga professeur" 
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold-200 rounded-full opacity-60"></div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-sage-200 rounded-full opacity-60"></div>
          </div>
        </div>
      </div>
    </section>

    {/* Curriculum Section */}
    <section className="py-20 bg-gradient-to-br from-cream-50 to-sage-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-6">
            Contenu de la formation
          </h2>
          <p className="text-xl text-sage-600 max-w-3xl mx-auto leading-relaxed">
            Un programme complet qui couvre tous les aspects essentiels de l'enseignement du yoga
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-sage-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Users className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800 text-center">Techniques de yoga</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Postures (asanas), respiration (pranayama), méditation, alignement, ajustements
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800 text-center">Philosophie & histoire</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Origines du yoga, textes fondamentaux, éthique de l'enseignement
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-sage-600 to-sage-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800 text-center">Anatomie & physiologie</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Compréhension du corps humain et prévention des blessures
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-600 to-gold-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <User className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800 text-center">Pédagogie</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Structure d'un cours, adaptation aux différents publics, communication
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-sage-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Award className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800 text-center">Pratique d'enseignement</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Mises en situation, retours constructifs, développement de la confiance
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    {/* Target Audience Section */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1665781665870-3364a8b5626f" 
              alt="Étudiants yoga formation" 
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-sage-200 rounded-full opacity-60"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-gold-200 rounded-full opacity-60"></div>
          </div>
          
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-6">
              Pour qui ?
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <Heart className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800 mb-2">Pratiquants passionnés</h3>
                  <p className="text-sage-600">
                    Pratiquants réguliers de yoga souhaitant devenir enseignants et partager leur passion
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mountain className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800 mb-2">Chercheurs de sagesse</h3>
                  <p className="text-sage-600">
                    Personnes désirant approfondir leurs connaissances personnelles et spirituelles
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Users className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800 mb-2">Professionnels du bien-être</h3>
                  <p className="text-sage-600">
                    Coachs, kinés, thérapeutes cherchant à élargir leurs compétences et services
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Benefits Section */}
    <section className="py-20 bg-gradient-to-br from-sage-50 to-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-6">
            Avantages de la formation
          </h2>
          <p className="text-xl text-sage-600 max-w-3xl mx-auto leading-relaxed">
            Une formation complète avec un accompagnement personnalisé pour votre réussite
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2 p-8">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-gradient-to-br from-sage-500 to-sage-600 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold text-sage-800 mb-2">
                  Encadrement expert
                </h3>
                <p className="text-sage-600 leading-relaxed">
                  Formateurs expérimentés et certifiés vous accompagnent tout au long de votre parcours
                </p>
              </div>
            </div>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2 p-8">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold text-sage-800 mb-2">
                  Groupes réduits
                </h3>
                <p className="text-sage-600 leading-relaxed">
                  Suivi personnalisé avec des groupes limités pour une attention individuelle
                </p>
              </div>
            </div>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2 p-8">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-gradient-to-br from-sage-600 to-sage-700 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold text-sage-800 mb-2">
                  Certification internationale
                </h3>
                <p className="text-sage-600 leading-relaxed">
                  Diplôme reconnu mondialement par Yoga Alliance pour enseigner partout
                </p>
              </div>
            </div>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2 p-8">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-gradient-to-br from-gold-600 to-gold-700 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold text-sage-800 mb-2">
                  Accès privilégié
                </h3>
                <p className="text-sage-600 leading-relaxed">
                  Cours réguliers gratuits pendant la formation et réseau professionnel
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>

    {/* Upcoming Sessions Section */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-4">
            Prochaines sessions
          </h2>
          <p className="text-lg text-sage-600 max-w-2xl mx-auto">
            Choisissez la formule qui correspond le mieux à votre emploi du temps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Session 1 */}
          <Card className="border-none shadow-xl bg-gradient-to-r from-sage-50 to-cream-50 hover:shadow-2xl transition-all duration-500 overflow-hidden">
            <div className="p-8">
              <div className="flex items-center mb-4">
                <Calendar className="h-5 w-5 text-gold-600 mr-2" />
                <Badge className="bg-sage-100 text-sage-700 text-sm">Février - Juin 2026</Badge>
              </div>
              <h3 className="text-2xl font-serif font-semibold text-sage-800 mb-3">
                📅 Session Week-ends & Soirées
              </h3>
              <p className="text-sage-600 leading-relaxed mb-6">
                Formation étalée sur plusieurs mois, idéale pour les personnes en activité. 
                Cours les week-ends et certains soirs de semaine.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-sage-600 mr-1" />
                  <span className="text-sage-600 text-sm">Format flexible</span>
                </div>
                <Button className="bg-sage-600 hover:bg-sage-700 text-white rounded-full px-6">
                  S'inscrire
                </Button>
              </div>
            </div>
          </Card>

          {/* Session 2 */}
          <Card className="border-none shadow-xl bg-gradient-to-r from-cream-50 to-sage-50 hover:shadow-2xl transition-all duration-500 overflow-hidden">
            <div className="p-8">
              <div className="flex items-center mb-4">
                <Calendar className="h-5 w-5 text-gold-600 mr-2" />
                <Badge className="bg-gold-100 text-gold-700 text-sm">Août - Novembre 2026</Badge>
              </div>
              <h3 className="text-2xl font-serif font-semibold text-sage-800 mb-3">
                📅 Session Intensive
              </h3>
              <p className="text-sage-600 leading-relaxed mb-6">
                Formation accélérée en semaine pour une immersion totale. 
                Parfaite pour ceux qui peuvent se consacrer pleinement.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-sage-600 mr-1" />
                  <span className="text-sage-600 text-sm">Temps plein</span>
                </div>
                <Button className="bg-sage-600 hover:bg-sage-700 text-white rounded-full px-6">
                  S'inscrire
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>

    {/* Pricing Section */}
    <section className="py-20 bg-gradient-to-br from-cream-50 to-sage-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-4">
            Tarifs et inscription
          </h2>
          <p className="text-lg text-sage-600 max-w-2xl mx-auto">
            Un investissement dans votre avenir professionnel et personnel
          </p>
        </div>

        <Card className="border-none shadow-2xl bg-white text-center overflow-hidden">
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/13811763/pexels-photo-13811763.jpeg" 
              alt="Formation certification" 
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 to-transparent"></div>
            <div className="absolute bottom-4 left-0 right-0 text-white">
              <h3 className="text-2xl font-serif font-bold">Formation Professeur 200H</h3>
            </div>
          </div>
          
          <CardContent className="p-8">
            <div className="mb-6">
              <div className="text-5xl font-bold text-sage-800 mb-2">1 800 000</div>
              <div className="text-sage-600 text-lg">FCFA</div>
              <div className="text-sm text-sage-500 mt-2">Formation complète 200 heures</div>
            </div>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-center">
                <Award className="h-5 w-5 text-gold-600 mr-2" />
                <span className="text-sage-700">Certification Yoga Alliance</span>
              </div>
              <div className="flex items-center justify-center">
                <Users className="h-5 w-5 text-sage-600 mr-2" />
                <span className="text-sage-700">Groupes réduits (max 12 personnes)</span>
              </div>
              <div className="flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-sage-600 mr-2" />
                <span className="text-sage-700">Manuel et matériel inclus</span>
              </div>
            </div>
            
            <div className="border-t border-sage-100 pt-6 mb-6">
              <p className="text-sage-600 mb-2">
                <strong>Paiement échelonné possible</strong>
              </p>
              <p className="text-sage-600 text-sm">
                Acompte de 400 000 FCFA pour confirmer l'inscription
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="flex-1 bg-sage-600 hover:bg-sage-700 text-white py-3 rounded-full">
                Demander la brochure
              </Button>
              <Button size="lg" variant="outline" className="flex-1 border-sage-600 text-sage-600 hover:bg-sage-600 hover:text-white py-3 rounded-full">
                S'inscrire en ligne
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>

    {/* Call to Action */}
    <section className="py-20 bg-gradient-to-r from-sage-600 via-sage-700 to-sage-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-24 h-24 border border-white rounded-full"></div>
        <div className="absolute top-20 right-20 w-16 h-16 border border-white rounded-full"></div>
        <div className="absolute bottom-10 left-1/3 w-20 h-20 border border-white rounded-full"></div>
      </div>
      
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
          Abidjan Yoga Studio
        </h2>
        <p className="text-2xl font-light mb-4">
          Former les enseignants de demain, inspirer les pratiquants d'aujourd'hui
        </p>
        <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Rejoignez notre communauté d'enseignants passionnés et contribuez à répandre 
          les bienfaits du yoga en Côte d'Ivoire et au-delà.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-sage-700 hover:bg-cream-50 px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300">
            Commencer ma formation
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-sage-700 px-8 py-4 rounded-full text-lg font-medium transition-all duration-300">
            Rendez-vous d'information
          </Button>
        </div>
      </div>
    </section>
  </div>
);

const WellnessPage = () => (
  <div className="pt-24 min-h-screen bg-cream-50">
    {/* Hero Section */}
    <section className="relative py-20 bg-gradient-to-br from-sage-50 to-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-light text-sage-800 mb-6">
            Bien-être & Yoga
          </h1>
          <p className="text-2xl md:text-3xl font-serif font-light text-gold-600 mb-6">
            Un espace pour prendre soin de vous
          </p>
          <p className="text-xl text-sage-600 max-w-4xl mx-auto leading-relaxed">
            Chez Abidjan Yoga Studio, le bien-être ne se limite pas aux postures de yoga. 
            Nous proposons un ensemble de pratiques et de soins complémentaires pour harmoniser le corps, l'esprit et l'âme. 
            Notre objectif : vous aider à vous sentir mieux dans votre corps et plus apaisé dans votre quotidien.
          </p>
        </div>
      </div>
    </section>

    {/* Wellness Services Section */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-4">
            Nos services bien-être
          </h2>
          <p className="text-lg text-sage-600 max-w-2xl mx-auto">
            Une gamme complète de soins pour votre équilibre physique et mental
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Massages */}
          <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1591343395082-e120087004b4" 
                alt="Massages relaxants" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-serif font-semibold">Massages relaxants</h3>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-sage-600 leading-relaxed">
                Soulagez les tensions musculaires, améliorez la circulation et retrouvez un état de détente profonde.
              </p>
            </CardContent>
          </Card>

          {/* Meditation */}
          <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1585330056789-f14b39921aae" 
                alt="Méditation guidée" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-serif font-semibold">Méditation guidée</h3>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-sage-600 leading-relaxed">
                Apprenez à calmer votre mental et à cultiver la pleine conscience pour une paix intérieure durable.
              </p>
            </CardContent>
          </Card>

          {/* Pranayama */}
          <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1554244933-d876deb6b2ff" 
                alt="Respiration consciente" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-serif font-semibold">Respiration consciente</h3>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-sage-600 leading-relaxed">
                Techniques pour améliorer l'oxygénation, réduire le stress et équilibrer l'énergie vitale.
              </p>
            </CardContent>
          </Card>

          {/* Nutrition */}
          <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1667890785988-8da12fd0989b" 
                alt="Nutrition santé" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-serif font-semibold">Ateliers nutrition</h3>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-sage-600 leading-relaxed">
                Conseils pour adopter une alimentation équilibrée et adaptée à votre mode de vie.
              </p>
            </CardContent>
          </Card>

          {/* Yoga Nidra */}
          <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1585330056789-f14b39921aae" 
                alt="Yoga Nidra" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-serif font-semibold">Relaxation profonde</h3>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-sage-600 leading-relaxed">
                Une pratique allongée qui régénère le corps et l'esprit en profondeur avec le Yoga Nidra.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    {/* Benefits Section */}
    <section className="py-20 bg-gradient-to-br from-cream-50 to-sage-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-4">
            Bienfaits sur le corps et l'esprit
          </h2>
          <p className="text-lg text-sage-600 max-w-2xl mx-auto">
            Découvrez comment nos services transforment votre bien-être au quotidien
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-sage-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800">Réduction du stress</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Diminution significative du stress et de l'anxiété grâce aux techniques de relaxation
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <User className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800">Amélioration posturale</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Meilleure souplesse et correction de la posture pour un corps plus harmonieux
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-sage-600 to-sage-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Sun className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800">Énergie vitale</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Stimulation et harmonisation de votre énergie pour plus de vitalité au quotidien
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-600 to-gold-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Moon className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800">Qualité du sommeil</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Amélioration significative de la qualité du sommeil et de la récupération
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-sage-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl font-serif text-sage-800">Système immunitaire</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sage-600 leading-relaxed">
                Renforcement naturel de vos défenses immunitaires par le bien-être global
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    {/* Target Audience Section */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1585330056789-f14b39921aae" 
              alt="Pour qui bien-être" 
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-sage-200 rounded-full opacity-60"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-gold-200 rounded-full opacity-60"></div>
          </div>
          
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-6">
              Pour qui ?
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <Heart className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800 mb-2">Pratiquants de yoga</h3>
                  <p className="text-sage-600">
                    Ceux qui veulent compléter leur pratique du yoga avec des soins holistiques
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Sun className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800 mb-2">Personnes fatiguées ou stressées</h3>
                  <p className="text-sage-600">
                    Celles qui cherchent à se régénérer et retrouver leur énergie vitale
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Users className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800 mb-2">Chercheurs d'équilibre</h3>
                  <p className="text-sage-600">
                    Celles et ceux en quête d'un équilibre global entre corps et esprit
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Booking Section */}
    <section className="py-20 bg-gradient-to-br from-sage-50 to-cream-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-light text-sage-800 mb-6">
          Réservez votre moment bien-être
        </h2>
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-center">
            <Calendar className="h-5 w-5 text-gold-600 mr-3" />
            <span className="text-sage-700 text-lg">📅 Séances sur rendez-vous uniquement</span>
          </div>
          <div className="flex items-center justify-center">
            <MapPin className="h-5 w-5 text-sage-600 mr-3" />
            <span className="text-sage-700 text-lg">📍 Abidjan Yoga Studio – Cocody, Abidjan</span>
          </div>
        </div>
        <p className="text-lg text-sage-600 mb-8">
          ➡ Réservez en ligne ou par téléphone
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-sage-600 hover:bg-sage-700 text-white px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300">
            Réserver en ligne
          </Button>
          <Button size="lg" variant="outline" className="border-sage-600 text-sage-600 hover:bg-sage-600 hover:text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-300">
            Nous appeler
          </Button>
        </div>
      </div>
    </section>

    {/* Call to Action */}
    <section className="py-20 bg-gradient-to-r from-sage-600 via-sage-700 to-sage-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-24 h-24 border border-white rounded-full"></div>
        <div className="absolute top-20 right-20 w-16 h-16 border border-white rounded-full"></div>
        <div className="absolute bottom-10 left-1/3 w-20 h-20 border border-white rounded-full"></div>
      </div>
      
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
          Votre bien-être est notre priorité
        </h2>
        <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Offrez-vous le cadeau du bien-être avec nos services personnalisés. 
          Prenez soin de vous, vous le méritez.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-sage-700 hover:bg-cream-50 px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300">
            Découvrir nos soins
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-sage-700 px-8 py-4 rounded-full text-lg font-medium transition-all duration-300">
            Prendre rendez-vous
          </Button>
        </div>
      </div>
    </section>
  </div>
);

const ContactPage = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    sujet: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Here you would normally send to your backend
      console.log('Form submitted:', formData);
      alert('Votre message a été envoyé avec succès ! Nous vous répondrons sous 24-48h.');
      // Reset form
      setFormData({
        nom: '',
        prenom: '',
        email: '',
        telephone: '',
        sujet: '',
        message: ''
      });
    } catch (error) {
      alert('Une erreur est survenue. Veuillez réessayer.');
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-cream-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-sage-50 to-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-serif font-light text-sage-800 mb-6">
              Contactez-nous
            </h1>
            <p className="text-2xl md:text-3xl font-serif font-light text-gold-600 mb-6">
              Nous sommes là pour vous
            </p>
            <p className="text-xl text-sage-600 max-w-4xl mx-auto leading-relaxed">
              Une question, un renseignement sur nos cours, ou envie de réserver une séance ? 
              L'équipe d'Abidjan Yoga Studio est à votre écoute et prête à vous accompagner.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-4xl font-serif font-light text-sage-800 mb-8">
                Nos coordonnées
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-sage-800 mb-1">📍 Adresse</h3>
                    <p className="text-sage-600">Abidjan, Riviera Palmeraie</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-sage-800 mb-1">📧 E-mail</h3>
                    <a href="mailto:support@abidjanyoga.com" className="text-sage-600 hover:text-sage-800 transition-colors">
                      support@abidjanyoga.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-gold-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-sage-800 mb-1">📱 Téléphone</h3>
                    <a href="tel:+22507475223228" className="text-sage-600 hover:text-sage-800 transition-colors">
                      +225 07 47 523 228
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Image */}
              <div className="mt-8 relative">
                <img 
                  src="https://images.unsplash.com/photo-1573496358961-3c82861ab8f4" 
                  alt="Équipe Abidjan Yoga Studio" 
                  className="w-full h-64 object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold-200 rounded-full opacity-60"></div>
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-sage-200 rounded-full opacity-60"></div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-4xl font-serif font-light text-sage-800 mb-2">
                Formulaire de contact
              </h2>
              <p className="text-sage-600 mb-8">
                (Les champs marqués d'un * sont obligatoires)
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="nom" className="block text-sm font-medium text-sage-800 mb-2">
                      Nom *
                    </label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      required
                      value={formData.nom}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-sage-200 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-colors"
                      placeholder="Votre nom"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="prenom" className="block text-sm font-medium text-sage-800 mb-2">
                      Prénom
                    </label>
                    <input
                      type="text"
                      id="prenom"
                      name="prenom"
                      value={formData.prenom}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-sage-200 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-colors"
                      placeholder="Votre prénom"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-sage-800 mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-sage-200 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-colors"
                      placeholder="votre@email.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="telephone" className="block text-sm font-medium text-sage-800 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      id="telephone"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-sage-200 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-colors"
                      placeholder="+225 07 XX XX XX XX"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sujet" className="block text-sm font-medium text-sage-800 mb-2">
                    Sujet *
                  </label>
                  <select
                    id="sujet"
                    name="sujet"
                    required
                    value={formData.sujet}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-sage-200 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Choisissez un sujet</option>
                    <option value="cours">Informations sur les cours</option>
                    <option value="reservation">Réservation de séance</option>
                    <option value="formation">Formation de professeur</option>
                    <option value="retraite">Retraites et événements</option>
                    <option value="bien-etre">Services bien-être</option>
                    <option value="autre">Autre demande</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-sage-800 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-sage-200 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-colors resize-none"
                    placeholder="Décrivez votre demande..."
                  ></textarea>
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-sage-600 hover:bg-sage-700 text-white py-4 rounded-lg text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Envoyer
                </Button>
              </form>

              <p className="mt-6 text-sm text-sage-600 text-center">
                Une fois le formulaire envoyé, nous vous répondrons sous 24 à 48 heures ouvrables.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hours & Location Section */}
      <section className="py-20 bg-gradient-to-br from-cream-50 to-sage-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Hours */}
            <Card className="border-none shadow-lg bg-white p-8 hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="pb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-sage-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-serif text-sage-800 text-center">
                  Horaires d'accueil
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sage-700 font-medium">Lundi – Vendredi</span>
                  <span className="text-sage-600">8h30 – 20h00</span>
                </div>
                <Separator className="bg-sage-100" />
                <div className="flex justify-between items-center">
                  <span className="text-sage-700 font-medium">Samedi</span>
                  <span className="text-sage-600">9h00 – 18h00</span>
                </div>
                <Separator className="bg-sage-100" />
                <div className="flex justify-between items-center">
                  <span className="text-sage-700 font-medium">Dimanche</span>
                  <span className="text-sage-600">fermé (sauf événements spéciaux)</span>
                </div>
              </CardContent>
            </Card>

            {/* Location */}
            <Card className="border-none shadow-lg bg-white p-8 hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="pb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-serif text-sage-800 text-center">
                  Venez nous rencontrer
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sage-600 leading-relaxed mb-6">
                  Notre studio est situé au cœur de la Riviera Palmeraie à Abidjan, 
                  facilement accessible et entouré d'un environnement calme et verdoyant.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-gold-600 mr-2" />
                    <span className="text-sage-700">Riviera Palmeraie, Abidjan</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <Phone className="h-5 w-5 text-sage-600 mr-2" />
                    <span className="text-sage-700">+225 07 47 523 228</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-sage-600 via-sage-700 to-sage-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-24 h-24 border border-white rounded-full"></div>
          <div className="absolute top-20 right-20 w-16 h-16 border border-white rounded-full"></div>
          <div className="absolute bottom-10 left-1/3 w-20 h-20 border border-white rounded-full"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
            Nous avons hâte de vous rencontrer
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Que ce soit pour une simple question ou pour commencer votre parcours yoga, 
            notre équipe est là pour vous accompagner avec bienveillance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-sage-700 hover:bg-cream-50 px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300">
              Nous appeler maintenant
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-sage-700 px-8 py-4 rounded-full text-lg font-medium transition-all duration-300">
              Nous rendre visite
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

// Main App Component
function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/retreats" element={<RetreatsPage />} />
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/wellness" element={<WellnessPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;