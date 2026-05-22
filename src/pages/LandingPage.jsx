import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  Clock, 
  ShieldCheck, 
  Truck,
  Apple,
  PlaySquare,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const foodItems = [
    {
      id: 1,
      name: "Spicy Beef Burger",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      price: "$12.99",
      tags: ["Burger", "Spicy"]
    },
    {
      id: 2,
      name: "Classic Pepperoni Pizza",
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      price: "$18.50",
      tags: ["Pizza", "Popular"]
    },
    {
      id: 3,
      name: "Fresh Salmon Salad",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      price: "$14.20",
      tags: ["Healthy", "Fresh"]
    },
    {
      id: 4,
      name: "Sushi Combo Box",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      price: "$22.00",
      tags: ["Japanese", "Seafood"]
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Jenkins",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      text: "The fastest delivery I have ever experienced. The food was still steaming hot when it arrived! Absolutely love the service.",
      role: "Food Blogger"
    },
    {
      id: 2,
      name: "Michael Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      text: "A lifesaver for my busy work days. The app is so easy to use, and the restaurant selection is fantastic.",
      role: "Software Engineer"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      text: "I love the quality of the restaurants they partner with. Always fresh, always on time. Highly recommended!",
      role: "Marketing Manager"
    }
  ];

  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen selection:bg-orange-200 selection:text-orange-900 overflow-hidden">
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="bg-orange-500 text-white p-2 rounded-xl">
                <ShoppingBag size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">Foodie<span className="text-orange-500">Go</span></span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-slate-600 hover:text-orange-500 font-medium transition-colors">Home</a>
              <a href="#menu" className="text-slate-600 hover:text-orange-500 font-medium transition-colors">Explore Menu</a>
              <a href="#features" className="text-slate-600 hover:text-orange-500 font-medium transition-colors">Why Us</a>
              <a href="#reviews" className="text-slate-600 hover:text-orange-500 font-medium transition-colors">Reviews</a>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <Link to="/login" className="text-slate-900 hover:text-orange-500 font-medium transition-colors cursor-pointer">Login</Link>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 cursor-pointer">
                Sign Up
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-slate-900 focus:outline-none"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg animate-in slide-in-from-top-2">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a href="#" className="block px-3 py-3 text-base font-medium text-slate-800 hover:bg-orange-50 hover:text-orange-500 rounded-md">Home</a>
              <a href="#menu" className="block px-3 py-3 text-base font-medium text-slate-800 hover:bg-orange-50 hover:text-orange-500 rounded-md">Explore Menu</a>
              <a href="#features" className="block px-3 py-3 text-base font-medium text-slate-800 hover:bg-orange-50 hover:text-orange-500 rounded-md">Why Us</a>
              <a href="#reviews" className="block px-3 py-3 text-base font-medium text-slate-800 hover:bg-orange-50 hover:text-orange-500 rounded-md">Reviews</a>
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3 px-3">
                <Link to="/login" className="block w-full text-center py-3 text-slate-800 font-medium border border-slate-200 rounded-xl">Login</Link>
                <button className="w-full text-center py-3 bg-orange-500 text-white font-medium rounded-xl shadow-md">Sign Up</button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-orange-400/20 rounded-full blur-3xl -z-10 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-yellow-300/20 rounded-full blur-3xl -z-10 -translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Hero Text */}
            <div className="max-w-2xl animate-in slide-in-from-bottom-8 duration-700">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 font-medium text-sm mb-6">
                <span className="flex h-2 w-2 rounded-full bg-orange-500"></span>
                #1 Food Delivery App in City
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
                Craving Something? <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">We Deliver it Fast.</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Enjoy your favorite meals from the best restaurants in town, delivered to your doorstep in under 30 minutes. Fresh, hot, and reliable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 flex items-center justify-center gap-2 group">
                  Order Now
                  <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </button>
                <button className="bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2">
                  <PlaySquare size={20} className="text-orange-500" />
                  How it works
                </button>
              </div>
              
              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-3">
                  <img className="w-10 h-10 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="User" />
                  <img className="w-10 h-10 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="User" />
                  <img className="w-10 h-10 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="User" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                    +2k
                  </div>
                </div>
                <div className="text-sm">
                  <div className="flex text-yellow-400">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                  </div>
                  <span className="font-semibold text-slate-800">4.9/5</span> from happy customers
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-in slide-in-from-right-8 duration-1000 delay-200 lg:ml-auto">
              {/* Main Image */}
              <div className="relative z-10 w-full max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-400 to-yellow-400 rounded-full blur-2xl opacity-40"></div>
                <img 
                  src="https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Delicious Burger" 
                  className="relative z-10 w-full h-auto rounded-full object-cover shadow-2xl border-8 border-white animate-[spin_60s_linear_infinite]"
                  style={{ animationPlayState: 'running' }}
                />
                
                {/* Floating Badges */}
                <div className="absolute top-10 -left-6 bg-white p-3 rounded-2xl shadow-xl flex items-center gap-3 z-20 animate-bounce" style={{ animationDuration: '3s' }}>
                  <div className="bg-orange-100 p-2 rounded-full text-orange-500">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Delivery</p>
                    <p className="text-sm font-bold text-slate-800">Under 30 mins</p>
                  </div>
                </div>

                <div className="absolute bottom-10 -right-6 bg-white p-3 rounded-2xl shadow-xl flex items-center gap-3 z-20 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                  <div className="bg-green-100 p-2 rounded-full text-green-500">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Quality</p>
                    <p className="text-sm font-bold text-slate-800">100% Guaranteed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-2">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">What Makes Us The Best</h3>
            <p className="text-slate-600 text-lg">We don't just deliver food, we deliver a delightful experience right to your dining table.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Feature 1 */}
            <div className="bg-slate-50 rounded-3xl p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-slate-100 hover:border-orange-200 group">
              <div className="w-20 h-20 mx-auto bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-orange-500 group-hover:text-white">
                <Truck size={36} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Lightning Fast Delivery</h4>
              <p className="text-slate-600 leading-relaxed">Our advanced routing system ensures your food reaches you while it's still piping hot.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-50 rounded-3xl p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-slate-100 hover:border-orange-200 group">
              <div className="w-20 h-20 mx-auto bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-orange-500 group-hover:text-white">
                <ShoppingBag size={36} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Wide Selection</h4>
              <p className="text-slate-600 leading-relaxed">Choose from hundreds of local restaurants and thousands of delicious menu items.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-50 rounded-3xl p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-slate-100 hover:border-orange-200 group">
              <div className="w-20 h-20 mx-auto bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-orange-500 group-hover:text-white">
                <ShieldCheck size={36} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Trusted Quality</h4>
              <p className="text-slate-600 leading-relaxed">We only partner with highly-rated restaurants that meet our strict quality standards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section id="menu" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-2">Our Menu</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">Explore Top Dishes</h3>
            </div>
            <button className="text-orange-500 font-semibold hover:text-orange-600 flex items-center gap-1 group">
              See All Menu 
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {foodItems.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {item.tags.map((tag, index) => (
                      <span key={index} className="bg-white/90 backdrop-blur text-slate-800 text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-xl text-slate-900 line-clamp-1">{item.name}</h4>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 mb-4 text-sm">
                    <Star size={16} className="text-yellow-400" fill="currentColor" />
                    <span className="font-semibold text-slate-700">{item.rating}</span>
                    <span className="mx-1">•</span>
                    <span>(120+ reviews)</span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100">
                    <span className="text-2xl font-extrabold text-slate-900">{item.price}</span>
                    <button className="bg-slate-900 hover:bg-orange-500 text-white p-3 rounded-xl transition-colors shadow-md">
                      <ShoppingBag size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-orange-500 rounded-[3rem] overflow-hidden relative">
            {/* Decorative background */}
            <div className="absolute top-0 right-0 w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
            
            <div className="grid md:grid-cols-2 items-center">
              <div className="p-10 lg:p-16 relative z-10 text-white">
                <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
                  Get The App For <br/> Better Experience
                </h2>
                <p className="text-orange-100 text-lg mb-10 max-w-md">
                  Download our mobile app to track your order in real-time, get exclusive deals, and reorder your favorites with one tap.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-2xl flex items-center gap-3 transition-colors">
                    <Apple size={32} />
                    <div className="text-left">
                      <div className="text-[10px] uppercase tracking-wider text-slate-300">Download on the</div>
                      <div className="text-lg font-bold leading-none mt-1">App Store</div>
                    </div>
                  </button>
                  <button className="bg-white hover:bg-slate-50 text-slate-900 px-6 py-3 rounded-2xl flex items-center gap-3 transition-colors shadow-xl">
                    <PlaySquare size={32} className="text-green-600" />
                    <div className="text-left">
                      <div className="text-[10px] uppercase tracking-wider text-slate-500">Get it on</div>
                      <div className="text-lg font-bold leading-none mt-1">Google Play</div>
                    </div>
                  </button>
                </div>
              </div>
              
              {/* Phone Mockups Image */}
              <div className="relative hidden md:block h-full min-h-[400px]">
                <img 
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="App interface" 
                  className="absolute bottom-0 right-10 w-3/4 object-cover rounded-tl-3xl shadow-2xl border-t-8 border-l-8 border-orange-400/30"
                  style={{ maxHeight: '90%' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-2">Testimonials</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">What Our Customers Say</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100">
                <div className="flex text-yellow-400 mb-6">
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                </div>
                <p className="text-slate-600 italic mb-8 text-lg">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <h5 className="font-bold text-slate-900">{testimonial.name}</h5>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-orange-500 text-white p-2 rounded-xl">
                  <ShoppingBag size={24} />
                </div>
                <span className="text-2xl font-bold tracking-tight text-white">Foodie<span className="text-orange-500">Go</span></span>
              </div>
              <p className="text-slate-400 mb-6">
                Delivering happiness to your doorstep. The fastest and most reliable food delivery service in the city.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
                  <MapPin size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
                  <Phone size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
                  <Mail size={20} />
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Menu</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Legal</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Cookie Policy</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Newsletter</h4>
              <p className="text-slate-400 mb-4">Subscribe to get special offers, free giveaways, and more.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-slate-800 text-white px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-xl transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © 2026 FoodieGo. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-500">
              <span>Made with ❤️ for food lovers</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
