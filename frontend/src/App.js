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
    { name: 'Blog', href: '/blog' },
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
            src="https://images.unsplash.com/photo-1608405059861-b21a68ae76a2" 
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
            <Button size="lg" className="bg-sage-600 hover:bg-sage-700 text-white px-8 py-4 rounded-full text-lg font-medium">
              Commencer maintenant
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-sage-800 px-8 py-4 rounded-full text-lg font-medium">
              Découvrir nos cours
            </Button>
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
                  src="https://images.unsplash.com/photo-1635101003219-3c1d41f12f3f" 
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
                  <Button size="sm" className="bg-sage-600 hover:bg-sage-700 text-white rounded-full">
                    En savoir plus
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1506126613408-eca07ce68773" 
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
                  <Button size="sm" className="bg-sage-600 hover:bg-sage-700 text-white rounded-full">
                    En savoir plus
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group border-none shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/reserve/YEc7WB6ASDydBTw6GDlF_antalya-beach-lulu.jpg" 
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
                  <Button size="sm" className="bg-sage-600 hover:bg-sage-700 text-white rounded-full">
                    En savoir plus
                  </Button>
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
              <Button className="mt-8 bg-sage-600 hover:bg-sage-700 text-white px-8 py-3 rounded-full">
                Visiter notre studio
              </Button>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1616940779493-6958fbd615fe" 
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
            <Button size="lg" className="bg-white text-sage-700 hover:bg-cream-50 px-8 py-4 rounded-full text-lg font-medium">
              Cours d'essai gratuit
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-sage-700 px-8 py-4 rounded-full text-lg font-medium">
              Voir les horaires
            </Button>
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
              <li><Link to="/blog" className="text-sage-300 hover:text-white transition-colors">Blog</Link></li>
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
                <span className="text-sage-300 text-sm">+225 XX XX XX XX</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 text-sage-400 mr-2" />
                <span className="text-sage-300 text-sm">info@abidjan-yoga.ci</span>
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
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-serif text-sage-800 mb-8">À propos d'Abidjan Yoga Studio</h1>
      <p className="text-lg text-sage-600">Contenu à venir...</p>
    </div>
  </div>
);

const CoursesPage = () => (
  <div className="pt-24 min-h-screen bg-cream-50">
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-serif text-sage-800 mb-8">Nos cours de yoga</h1>
      <p className="text-lg text-sage-600">Contenu à venir...</p>
    </div>
  </div>
);

const RetreatsPage = () => (
  <div className="pt-24 min-h-screen bg-cream-50">
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-serif text-sage-800 mb-8">Retraites & Événements</h1>
      <p className="text-lg text-sage-600">Contenu à venir...</p>
    </div>
  </div>
);

const TrainingPage = () => (
  <div className="pt-24 min-h-screen bg-cream-50">
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-serif text-sage-800 mb-8">Formations de professeurs</h1>
      <p className="text-lg text-sage-600">Contenu à venir...</p>
    </div>
  </div>
);

const BlogPage = () => (
  <div className="pt-24 min-h-screen bg-cream-50">
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-serif text-sage-800 mb-8">Blog & Conseils bien-être</h1>
      <p className="text-lg text-sage-600">Contenu à venir...</p>
    </div>
  </div>
);

const ContactPage = () => (
  <div className="pt-24 min-h-screen bg-cream-50">
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-serif text-sage-800 mb-8">Contactez-nous</h1>
      <p className="text-lg text-sage-600">Contenu à venir...</p>
    </div>
  </div>
);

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
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;