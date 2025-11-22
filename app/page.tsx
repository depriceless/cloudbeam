"use client";

import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft, Users, CheckCircle, Star, Clock, Plus, Minus, ChevronDown } from 'lucide-react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';

// Complete Constants - No Shortcuts
const COURSES = [
  {
    id: 1,
    title: "Basic Computer Skills",
    description: "Learn essential computer operations, Microsoft Office, internet basics, and file management",
    image: "./basic-computer.jpg",
    duration: "6 Weeks",
    level: "All Ages",
    rating: "4.8",
    reviews: "150",
    tag: "Absolute Beginner",
    buttonColor: "bg-blue-600 hover:bg-blue-700"
  },
  {
    id: 2,
    title: "Web Development Fundamentals",
    description: "Master HTML, CSS, and JavaScript to build modern, responsive websites",
    image: "./web-development.jpg",
    duration: "8 Weeks",
    level: "Beginner",
    rating: "4.9",
    reviews: "120",
    tag: "Beginner Friendly",
    buttonColor: "bg-purple-600 hover:bg-purple-700"
  },
  {
    id: 3,
    title: "Graphic Design",
    description: "Learn Photoshop, Illustrator, and design principles to create stunning visuals",
    image: "./graphic-design.jpg",
    duration: "10 Weeks",
    level: "All Levels",
    rating: "4.7",
    reviews: "90",
    tag: "Creative",
    buttonColor: "bg-green-600 hover:bg-green-700"
  },
  {
    id: 4,
    title: "Python Programming",
    description: "Learn Python from basics to advanced concepts including data science and automation",
    image: "./python-programming.jpg",
    duration: "12 Weeks",
    level: "Beginner+",
    rating: "4.9",
    reviews: "95",
    tag: "Programming",
    buttonColor: "bg-orange-600 hover:bg-orange-700"
  },
  {
    id: 5,
    title: "Data Analysis",
    description: "Master Excel, SQL, and data visualization tools for business intelligence",
    image: "./data-analysis.jpg",
    duration: "8 Weeks",
    level: "Intermediate",
    rating: "4.8",
    reviews: "75",
    tag: "Advanced",
    buttonColor: "bg-red-600 hover:bg-red-700"
  },
  {
    id: 6,
    title: "Digital Marketing",
    description: "Learn SEO, social media marketing, Google Ads, and content strategy",
    image: "./digital-marketing.jpg",
    duration: "10 Weeks",
    level: "All Levels",
    rating: "4.7",
    reviews: "80",
    tag: "Business",
    buttonColor: "bg-indigo-600 hover:bg-indigo-700"
  }
];

const FEATURES = [
  {
    icon: Users,
    title: "Industry Expert Instructors",
    description: "Learn from professionals with 10+ years of real-world experience in software development, web design, and tech education.",
    color: "from-blue-500 to-blue-600",
    borderColor: "hover:border-blue-500",
    checkColor: "text-blue-600",
    checkText: "Verified Professionals"
  },
  {
    icon: Clock,
    title: "Flexible Learning Options",
    description: "Weekend classes, evening sessions, and pay-per-class options that fit your schedule and budget perfectly.",
    color: "from-purple-500 to-purple-600",
    borderColor: "hover:border-purple-500",
    checkColor: "text-purple-600",
    checkText: "Your Schedule, Your Pace"
  },
  {
    icon: CheckCircle,
    title: "Real-World Projects",
    description: "Build actual websites, apps, and portfolios you can showcase to employers - not just theory.",
    color: "from-green-500 to-green-600",
    borderColor: "hover:border-green-500",
    checkColor: "text-green-600",
    checkText: "Portfolio-Ready Work"
  },
  {
    icon: Users,
    title: "Small Class Sizes",
    description: "Maximum 15 students per class ensures personalized attention and support for every learner.",
    color: "from-orange-500 to-orange-600",
    borderColor: "hover:border-orange-500",
    checkColor: "text-orange-600",
    checkText: "1-on-1 Support Available"
  },
  {
    icon: Star,
    title: "Career Guidance",
    description: "Resume reviews, interview prep, and job placement assistance to help launch your tech career.",
    color: "from-red-500 to-red-600",
    borderColor: "hover:border-red-500",
    checkColor: "text-red-600",
    checkText: "Lifetime Career Support"
  },
  {
    icon: Star,
    title: "Recognized Certificates",
    description: "Earn industry-recognized certificates that add value to your resume and LinkedIn profile.",
    color: "from-indigo-500 to-indigo-600",
    borderColor: "hover:border-indigo-500",
    checkColor: "text-indigo-600",
    checkText: "Shareable Credentials"
  }
];

const STATS = [
  { number: "500+", label: "Students Enrolled" },
  { number: "15+", label: "Expert Courses" },
  { number: "4.9/5", label: "Student Rating" }
];

const COURSE_INCLUDES = [
  "Flexible Payment Options",
  "Pay Per Class Available",
  "Full Course Discount",
  "Certificate of Completion"
];

const FAQS = [
  {
    id: 1,
    question: "Do I need any prior coding experience to join?",
    answer: "No prior experience needed! We offer courses for absolute beginners to advanced levels. Our Basic Computer Skills course is specifically designed for complete beginners with no coding background."
  },
  {
    id: 2,
    question: "What are the payment options available?",
    answer: "We offer flexible payment options including pay-per-class and full course payment plans. You can choose what works best for your budget. Contact us for detailed pricing information."
  },
  {
    id: 3,
    question: "What is the class schedule like?",
    answer: "We offer flexible learning options including weekend classes, evening sessions, and intensive bootcamps. You can choose a schedule that fits your availability and learning pace."
  },
  {
    id: 4,
    question: "Do you provide certificates after course completion?",
    answer: "Yes, all students receive industry-recognized certificates upon successful completion of their courses. These certificates can be added to your resume and LinkedIn profile."
  },
  {
    id: 5,
    question: "What kind of support do you offer after the course?",
    answer: "We provide lifetime career support including resume reviews, interview preparation, job placement assistance, and access to our alumni network and community resources."
  },
  {
    id: 6,
    question: "Can kids and teenagers join your courses?",
    answer: "Absolutely! We welcome students of all ages. We have specialized programs for kids (8-12), teenagers (13-17), and adults. Our curriculum is tailored to different age groups and learning styles."
  }
];

// Complete Types
type Course = {
  id: number;
  title: string;
  description: string;
  image: string;
  duration: string;
  level: string;
  rating: string;
  reviews: string;
  tag: string;
  buttonColor: string;
};

type Feature = {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  color: string;
  borderColor: string;
  checkColor: string;
  checkText: string;
};

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);
  const [openFaqId, setOpenFaqId] = useState<number | null>(null);
  
  // Responsive slides to show
  const getSlidesToShow = () => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const totalSlides = Math.ceil(COURSES.length / slidesToShow);

  useEffect(() => {
    let resizeTimeout: NodeJS.Timeout;
    
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        setSlidesToShow(getSlidesToShow());
        setCurrentSlide(0);
      }, 150);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 8000);

    return () => clearInterval(interval);
  }, [totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const getCurrentCourses = (): Course[] => {
    const startIndex = currentSlide * slidesToShow;
    return COURSES.slice(startIndex, startIndex + slidesToShow);
  };

  const toggleFaq = (id: number) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section - Fixed Spacing with Content Pushed Down */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-0">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.jpg" 
            alt="Students learning to code at Cloud Beam Academy" 
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/85 to-gray-900/70"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-center">
            
            {/* Left Content - Pushed Down */}
            <div className="text-center lg:text-left mt-8 md:mt-12 lg:mt-16">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white mb-3 md:mb-4">
                Coding Education for Everyone
                <span className="block mt-1 md:mt-2 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
                  Kids, Teens & Adults Welcome
                </span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed mb-4 md:mb-6 max-w-xl mx-auto lg:mx-0">
                Start your programming journey with expert instructors. Master HTML, CSS, and JavaScript from scratch. No experience needed - just curiosity!
              </p>

              <div className="flex flex-col sm:flex-row gap-2 md:gap-3 mb-4 md:mb-6 justify-center lg:justify-start">
                <button 
                  className="group relative px-5 py-2.5 md:px-6 md:py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full font-semibold text-sm md:text-base transition-all duration-300 transform hover:scale-105 hover:shadow-lg shadow-md overflow-hidden"
                  aria-label="Start Learning Now"
                >
                  <span className="relative z-10 flex items-center justify-center gap-1 md:gap-2">
                    Start Learning Now
                    <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>

                <button 
                  className="group px-5 py-2.5 md:px-6 md:py-3 bg-white/10 backdrop-blur-sm border border-white/30 text-white rounded-full font-semibold text-sm md:text-base transition-all duration-300 hover:bg-white/20 hover:border-white/50 flex items-center justify-center gap-1 md:gap-2"
                  aria-label="View All Courses"
                >
                  <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
                  View Courses
                </button>
              </div>

              <div className="flex flex-wrap gap-3 md:gap-4 pt-3 md:pt-4 border-t border-white/20 justify-center lg:justify-start">
                {STATS.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1">{stat.number}</div>
                    <div className="text-xs text-gray-300">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Student Image - Increased Size */}
            <div className="flex justify-center lg:justify-end items-center mt-4 lg:mt-0">
              <div className="relative w-full max-w-sm lg:max-w-none lg:w-[380px] xl:w-[420px]">
                {/* Decorative background elements */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 rounded-[2.5rem] lg:rounded-[3.5rem] blur-lg opacity-20 animate-pulse"></div>
                
                {/* Main image container */}
                <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[420px] rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden border-2 lg:border-4 border-white/20 shadow-lg transform hover:scale-105 transition-transform duration-500">
                  <img 
                    src="/student.jpg" 
                    alt="Student learning to code at Cloud Beam Academy" 
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  {/* Overlay gradient for better text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Floating decorative elements */}
                <div className="absolute -top-3 -right-3 w-12 h-12 lg:w-14 lg:h-14 bg-green-500 rounded-full opacity-20 animate-bounce"></div>
                <div className="absolute -bottom-3 -left-3 w-10 h-10 lg:w-12 lg:h-12 bg-blue-500 rounded-full opacity-20 animate-bounce delay-100"></div>
                
                {/* Achievement badge */}
                <div className="absolute -bottom-3 -right-3 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md border border-white/20">
                  <div className="text-sm font-bold text-blue-600">5+ Years</div>
                  <div className="text-xs text-gray-600">Teaching Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section - Professional Border Design - Picture Between Text and Cards on Mobile */}
<section className="py-10 md:py-16 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-8 md:mb-12">
    </div>

    {/* Desktop Layout - Image Left, Content Right (Unchanged) */}
    <div className="hidden lg:grid lg:grid-cols-2 gap-6 md:gap-8 items-center">
      
      {/* Image Column - Desktop */}
      <div className="relative">
        {/* Main image container with professional borders */}
        <div className="relative rounded-2xl overflow-hidden shadow-lg">
          <div className="absolute -left-3 -top-3 w-6 h-6 border-l-2 border-t-2 border-blue-500 rounded-tl-lg z-10"></div>
          <div className="absolute -right-3 -top-3 w-6 h-6 border-r-2 border-t-2 border-blue-500 rounded-tr-lg z-10"></div>
          <div className="absolute -left-3 -bottom-3 w-6 h-6 border-l-2 border-b-2 border-blue-500 rounded-bl-lg z-10"></div>
          <div className="absolute -right-3 -bottom-3 w-6 h-6 border-r-2 border-b-2 border-blue-500 rounded-br-lg z-10"></div>
          
          <img 
            src="/classroom.jpg" 
            alt="Cloud Beam Academy classroom with students learning" 
            className="w-full h-[420px] object-cover relative z-0"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 z-0"></div>
          
          {/* Floating info card */}
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md border border-white/20 z-10">
            <div className="text-lg font-bold text-blue-600">5+ Years</div>
            <div className="text-xs text-gray-600">Teaching Excellence</div>
          </div>
        </div>

        {/* Decorative elements for desktop */}
        <div className="absolute -left-4 top-8 w-1 h-32 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full"></div>
        <div className="absolute -left-4 bottom-8 w-1 h-24 bg-gradient-to-b from-green-500 to-green-600 rounded-full"></div>
      </div>

      {/* Content Column - Desktop */}
      <div>
        <h3 className="text-2xl font-bold text-blue-600 mb-4">
          About Us
        </h3>
        
        <div className="space-y-4 mb-6">
          <p className="text-base text-gray-600 leading-relaxed">
            Cloud Beam Academy is a premier coding education center dedicated to making technology accessible to everyone. From curious kids to career-changing adults, we provide comprehensive training in web development, programming, and digital skills.
          </p>
          <p className="text-base text-gray-600 leading-relaxed">
            Our experienced instructors use hands-on, project-based learning to ensure every student not only understands coding concepts but can apply them to build real-world applications.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-1">Expert Instructors</h4>
              <p className="text-gray-600 text-xs">Learn from industry professionals</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-1">Hands-On Projects</h4>
              <p className="text-gray-600 text-xs">Build real applications</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-1">All Ages Welcome</h4>
              <p className="text-gray-600 text-xs">Kids, teens, and adults</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-1">Fast-Track Learning</h4>
              <p className="text-gray-600 text-xs">Accelerated programs</p>
            </div>
          </div>
        </div>

        <div className="text-left">
          <button 
            className="group inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-semibold text-base rounded-full hover:bg-blue-700 transition-all duration-300 hover:shadow-md transform hover:scale-105"
            aria-label="Explore Our Courses"
          >
            Explore Our Courses
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>

    {/* Mobile Layout - Text -> Picture -> Feature Cards */}
    <div className="lg:hidden">
      {/* Text Content - First on Mobile */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-blue-600 mb-3">
          About Us
        </h3>
        
        <div className="space-y-3 mb-6">
          <p className="text-sm text-gray-600 leading-relaxed">
            Cloud Beam Academy is a premier coding education center dedicated to making technology accessible to everyone. From curious kids to career-changing adults, we provide comprehensive training in web development, programming, and digital skills.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Our experienced instructors use hands-on, project-based learning to ensure every student not only understands coding concepts but can apply them to build real-world applications.
          </p>
        </div>
      </div>

      {/* Picture - Second on Mobile (Between Text and Cards) */}
      <div className="relative mb-6">
        <div className="relative rounded-xl overflow-hidden shadow-lg">
          <div className="absolute -left-3 -top-3 w-6 h-6 border-l-2 border-t-2 border-blue-500 rounded-tl-lg z-10"></div>
          <div className="absolute -right-3 -top-3 w-6 h-6 border-r-2 border-t-2 border-blue-500 rounded-tr-lg z-10"></div>
          <div className="absolute -left-3 -bottom-3 w-6 h-6 border-l-2 border-b-2 border-blue-500 rounded-bl-lg z-10"></div>
          <div className="absolute -right-3 -bottom-3 w-6 h-6 border-r-2 border-b-2 border-blue-500 rounded-br-lg z-10"></div>
          
          <img 
            src="/classroom.jpg" 
            alt="Cloud Beam Academy classroom with students learning" 
            className="w-full h-[350px] object-cover relative z-0"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 z-0"></div>
          
          {/* Floating info card */}
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md border border-white/20 z-10">
            <div className="text-lg font-bold text-blue-600">5+ Years</div>
            <div className="text-xs text-gray-600">Teaching Excellence</div>
          </div>
        </div>
      </div>

      {/* Feature Cards - Third on Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
        <div className="flex items-start gap-2 p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-1 text-sm">Expert Instructors</h4>
            <p className="text-gray-600 text-xs">Learn from industry professionals</p>
          </div>
        </div>

        <div className="flex items-start gap-2 p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
            <CheckCircle className="w-4 h-4 text-green-600" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-1 text-sm">Hands-On Projects</h4>
            <p className="text-gray-600 text-xs">Build real applications</p>
          </div>
        </div>

        <div className="flex items-start gap-2 p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
            <Star className="w-4 h-4 text-purple-600" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-1 text-sm">All Ages Welcome</h4>
            <p className="text-gray-600 text-xs">Kids, teens, and adults</p>
          </div>
        </div>

        <div className="flex items-start gap-2 p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
            <Clock className="w-4 h-4 text-orange-600" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-1 text-sm">Fast-Track Learning</h4>
            <p className="text-gray-600 text-xs">Accelerated programs</p>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="text-center">
        <button 
          className="group inline-flex items-center gap-1 px-4 py-2 bg-blue-600 text-white font-semibold text-sm rounded-full hover:bg-blue-700 transition-all duration-300 hover:shadow-md transform hover:scale-105"
          aria-label="Explore Our Courses"
        >
          Explore Our Courses
          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  </div>
</section>

      {/* Courses Section */}
      <section className="py-10 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-blue-600 mb-3">
              Our Courses
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive training programs for all levels - from basic computer skills to advanced programming
            </p>
          </div>

          <div className="text-center mb-4 md:mb-8">
            <div className="bg-blue-50 rounded-lg p-3 md:p-4 inline-block max-w-md border border-blue-100">
              <h3 className="text-base md:text-lg font-bold text-blue-900 mb-1">Flexible Payment Options</h3>
              <p className="text-blue-700 text-sm md:text-base">Choose what works for you: Pay per class or full course payment</p>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-6 md:mb-10">
              {getCurrentCourses().map((course) => (
                <div 
                  key={course.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden"
                >
                  <div className="h-36 sm:h-40 bg-gray-900 relative overflow-hidden">
                    <img 
                      src={course.image} 
                      alt={`${course.title} course at Cloud Beam Academy`} 
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className="absolute bottom-2 left-2">
                      <span className="bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium">
                        {course.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 md:p-4">
                    <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1 md:mb-2">{course.title}</h3>
                    <p className="text-gray-600 text-xs md:text-sm mb-2 md:mb-3 leading-relaxed line-clamp-2">{course.description}</p>
                    
                    <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-600">{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-600">{course.level}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-2 md:mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span className="text-xs font-semibold text-gray-900">{course.rating}</span>
                        <span className="text-xs text-gray-600">({course.reviews})</span>
                      </div>
                    </div>

                    <button 
                      className={`w-full ${course.buttonColor} text-white py-2 rounded-lg font-semibold text-xs md:text-sm transition-all duration-300`}
                      aria-label={`Enroll in ${course.title} course`}
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Slider Navigation */}
            {totalSlides > 1 && (
              <div className="flex justify-center items-center gap-3 mb-4 md:mb-8">
                <button 
                  onClick={prevSlide}
                  className="p-1.5 md:p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="Previous courses"
                >
                  <ArrowLeft className="w-3 h-3 md:w-4 md:h-4 text-gray-600" />
                </button>
                
                <div className="flex gap-1.5" aria-label="Course slider indicators">
                  {Array.from({ length: totalSlides }).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full transition-all duration-300 ${
                        index === currentSlide ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                      aria-current={index === currentSlide ? 'true' : 'false'}
                    />
                  ))}
                </div>
                
                <button 
                  onClick={nextSlide}
                  className="p-1.5 md:p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="Next courses"
                >
                  <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-gray-600" />
                </button>
              </div>
            )}

            {/* Payment Options */}
            <div className="text-center mb-4 md:mb-6">
              <div className="bg-gray-50 rounded-lg p-3 md:p-4 max-w-xl mx-auto border border-gray-200">
                <h4 className="text-base md:text-lg font-bold text-gray-900 mb-2">All Courses Include:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 text-xs md:text-sm text-gray-600">
                  {COURSE_INCLUDES.map((item, index) => (
                    <div key={index} className="flex items-center gap-1.5">
                      <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* View All Courses Button */}
            <div className="text-center">
              <button 
                className="group inline-flex items-center gap-1.5 px-4 py-2 md:px-5 md:py-2.5 bg-blue-600 text-white font-semibold text-sm md:text-base rounded-full hover:bg-blue-700 transition-all duration-300 hover:shadow-md transform hover:scale-105"
                aria-label={`View all ${COURSES.length} courses`}
              >
                View All {COURSES.length} Courses
                <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-10 md:py-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-3xl font-bold text-blue-600 mb-3">
              Why Choose Cloud Beam Academy?
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              We're not just another coding school - we're your partner in building a successful tech career
            </p>
          </div>

          {/* Main Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-8 md:mb-12">
            {FEATURES.map((feature, index) => (
              <div 
                key={index}
                className="group bg-white p-3 md:p-4 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-blue-200 hover:border-blue-400 skew-x-3 hover:skew-x-0"
              >
                <div className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-xs md:text-sm mb-3 leading-relaxed">{feature.description}</p>
                <div className={`flex items-center gap-1.5 font-semibold text-xs md:text-sm ${feature.checkColor}`}>
                  <CheckCircle className="w-3 h-3 md:w-4 md:h-4" />
                  <span className="whitespace-nowrap">{feature.checkText}</span>
                </div>
              </div>
            ))}
          </div>
          
         
        </div>
      </section>

      {/* Our Learning Journey */}
      <section className="py-12 md:py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-600 mb-3">
              Our Learning Journey
            </h2>
            <p className="text-base text-gray-600 max-w-xl mx-auto">
              A structured path from beginner to job-ready developer
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Side - Steps */}
            <div className="space-y-6">
              {/* Step 1 */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">1</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Foundation Building</h3>
                  <p className="text-gray-600 text-sm">Master core programming concepts through interactive lessons and practical exercises</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">2</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Project Development</h3>
                  <p className="text-gray-600 text-sm">Build real-world applications and create portfolio-worthy projects</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">3</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Expert Mentorship</h3>
                  <p className="text-gray-600 text-sm">Receive personalized guidance and code reviews from industry professionals</p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">4</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Career Launch</h3>
                  <p className="text-gray-600 text-sm">Prepare for interviews and connect with job opportunities in the tech industry</p>
                </div>
              </div>
            </div>

            {/* Right Side - Professional Image */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-2 shadow-xl">
                <img 
                  src="./our.jpg"
                  alt="Professional coding workshop with focused learning environment" 
                  className="w-full h-[400px] object-cover rounded-xl"
                  loading="lazy"
                />
              </div>
              
              {/* Stats Overlay */}
              <div className="absolute -bottom-4 -left-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg border border-gray-100">
                <div className="flex items-center gap-4">

                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-8">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 duration-300">
              Start Your Journey Today
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section - Restructured with Accordion */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-600 mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-gray-600 max-w-xl mx-auto">
              Find answers to common questions about our courses, enrollment process, and learning experience
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div 
                key={faq.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 overflow-hidden"
              >
                <button 
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center group"
                  aria-expanded={openFaqId === faq.id}
                >
                  <span className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <div className="flex-shrink-0">
                    {openFaqId === faq.id ? (
                      <Minus className="w-5 h-5 text-blue-600 transition-transform duration-300" />
                    ) : (
                      <Plus className="w-5 h-5 text-blue-600 transition-transform duration-300 group-hover:scale-110" />
                    )}
                  </div>
                </button>
                
                <div 
                  className={`transition-all duration-300 ease-in-out ${
                    openFaqId === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  } overflow-hidden`}
                >
                  <div className="px-6 pb-4 pt-2">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Still have questions CTA */}
          <div className="text-center mt-12 bg-blue-50 rounded-xl p-8 border border-blue-200">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Still have questions?</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Contact our team and we'll be happy to help you with any questions you may have.
            </p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 duration-300">
              Contact Us
            </button>
          </div>
        </div>
      </section>
      {/* Footer Section */}
      <Footer />
    </div>
  );
}