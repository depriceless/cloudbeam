"use client";

import { useState, useEffect } from 'react';
import { Trophy, Award, Target, Users, Heart, Shield, Zap, Star, ChevronRight, TrendingUp, Globe, ArrowRight, CheckCircle, BookOpen, Map } from 'lucide-react';
import { LucideIcon } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

type ColorType = 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'indigo';

interface ValueItem {
  icon: LucideIcon;
  title: string;
  description: string;
  color: ColorType;
}

interface WhatWeDoItem {
  icon: LucideIcon;
  title: string;
  description: string;
  color: ColorType;
}

export default function AboutUsPage() {
  const [heroVisible, setHeroVisible] = useState(false);
  const [storyVisible, setStoryVisible] = useState(false);
  const [valuesVisible, setValuesVisible] = useState(false);
  const [impactVisible, setImpactVisible] = useState(false);
  const [facilitiesVisible, setFacilitiesVisible] = useState(false);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setStoryVisible(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById('story-section');
    if (section) observer.observe(section);
    return () => { if (section) observer.unobserve(section); };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setValuesVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('values-section');
    if (section) observer.observe(section);
    return () => { if (section) observer.unobserve(section); };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setImpactVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('impact-section');
    if (section) observer.observe(section);
    return () => { if (section) observer.unobserve(section); };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setFacilitiesVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('facilities-section');
    if (section) observer.observe(section);
    return () => { if (section) observer.unobserve(section); };
  }, []);

  const values: ValueItem[] = [
    {
      icon: Trophy,
      title: "Excellence",
      description: "We maintain the highest standards in curriculum design, instruction, and student support.",
      color: "blue"
    },
    {
      icon: Heart,
      title: "Student-Centered",
      description: "Every decision focuses on delivering the best learning experience and outcomes.",
      color: "red"
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "We operate with transparency and ethical practices in all interactions.",
      color: "green"
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Constantly updating programs with latest industry trends and technologies.",
      color: "orange"
    },
    {
      icon: Users,
      title: "Community",
      description: "Building supportive environments for students to connect and grow together.",
      color: "purple"
    },
    {
      icon: Target,
      title: "Accessibility",
      description: "Quality tech education accessible to everyone, regardless of background.",
      color: "indigo"
    }
  ];

  const whatWeDo: WhatWeDoItem[] = [
    {
      icon: Target,
      title: "Tech Education",
      description: "Structured courses from basic skills to advanced programming and development.",
      color: "blue"
    },
    {
      icon: TrendingUp,
      title: "Career Development",
      description: "Personalized learning plans and job placement assistance for career transitions.",
      color: "green"
    },
    {
      icon: BookOpen,
      title: "Practical Learning",
      description: "Hands-on projects building real skills employers are looking for.",
      color: "purple"
    },
    {
      icon: Users,
      title: "All Ages Welcome",
      description: "Specialized programs for kids, teenagers, and adults with tailored approaches.",
      color: "orange"
    }
  ];

  const impactMetrics = [
    {
      icon: Users,
      metric: "Skill Development",
      description: "Measurable improvement in technical skills and problem-solving abilities"
    },
    {
      icon: BookOpen,
      metric: "Career Advancement",
      description: "Successful transitions into tech roles and professional growth"
    },
    {
      icon: TrendingUp,
      metric: "Industry Relevance",
      description: "Curriculum aligned with current market demands and requirements"
    },
    {
      icon: Globe,
      metric: "Community Impact",
      description: "Creating opportunities for diverse learners in tech industry"
    }
  ];

  const getColorClasses = (color: ColorType) => {
    const colors = {
      blue: { bg: "bg-blue-500", light: "bg-blue-500/10", text: "text-blue-600", border: "border-blue-500", gradient: "from-blue-500 to-blue-600" },
      red: { bg: "bg-red-500", light: "bg-red-500/10", text: "text-red-600", border: "border-red-500", gradient: "from-red-500 to-red-600" },
      green: { bg: "bg-green-500", light: "bg-green-500/10", text: "text-green-600", border: "border-green-500", gradient: "from-green-500 to-green-600" },
      purple: { bg: "bg-purple-500", light: "bg-purple-500/10", text: "text-purple-600", border: "border-purple-500", gradient: "from-purple-500 to-purple-600" },
      orange: { bg: "bg-orange-500", light: "bg-orange-500/10", text: "text-orange-600", border: "border-orange-500", gradient: "from-orange-500 to-orange-600" },
      indigo: { bg: "bg-indigo-500", light: "bg-indigo-500/10", text: "text-indigo-600", border: "border-indigo-500", gradient: "from-indigo-500 to-indigo-600" }
    };
    return colors[color];
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-slate-900 pt-24 pb-8 md:pt-36 md:pb-14 lg:pt-40 lg:pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&q=80" 
            alt="About Cloud Beam Academy" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-slate-900/80" />
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-5 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-5 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center w-full">
            <div className={`w-full transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
              <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1.5 mb-4 md:mb-6">
                <Award className="h-4 w-4 text-blue-500" />
                <span className="text-xs font-semibold text-blue-500 tracking-wide">ABOUT CLOUD BEAM ACADEMY</span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-white mb-4 leading-tight">
                Empowering Lives Through Technology Education
              </h1>
              
              <p className="text-sm md:text-base lg:text-lg text-gray-300 leading-relaxed mb-6 md:mb-8">
                Cloud Beam Academy was born from a simple observation: too many talented individuals were being held back from tech careers due to lack of accessible, quality education. We're changing that narrative, one student at a time.
              </p>

              <div className="flex flex-wrap gap-3">
                <button className="group bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 md:px-8 md:py-4 rounded-lg font-bold text-sm md:text-base transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center space-x-2">
                  <span>Explore Our Courses</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className={`w-full transition-all duration-1000 delay-300 ${heroVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
              <div className="relative mt-6 lg:mt-0 w-full">
                <div className="aspect-[4/3] rounded-xl md:rounded-2xl overflow-hidden shadow-2xl w-full">
                  <img 
                    src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80" 
                    alt="Students learning" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 md:-bottom-3 md:-right-3 w-16 h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 bg-blue-500/20 rounded-xl -z-10" />
                <div className="absolute -top-2 -left-2 md:-top-3 md:-left-3 w-12 h-12 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-purple-500/20 rounded-xl -z-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="story-section" className="py-12 md:py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center w-full">
            <div className={`w-full transition-all duration-1000 ${storyVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                Our Story
              </h2>
              
              <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
                <p>
                  In 2019, our founders—experienced software developers and educators—decided to change the landscape of tech education. What started as small weekend coding workshops quickly grew into a full-fledged academy.
                </p>
                <p>
                  We saw firsthand how the right guidance, practical projects, and supportive community could transform complete beginners into confident developers. Our approach combines hands-on learning with mentorship from industry experts.
                </p>
                <p>
                  Today, we're proud to have helped over 500 students launch successful careers in technology. Our graduates work at leading tech companies, run their own startups, and continue to inspire the next generation of learners.
                </p>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">5+ Years of Excellence</p>
                    <p className="text-gray-600 text-xs">Consistently delivering quality tech education since 2019</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Industry-Aligned Curriculum</p>
                    <p className="text-gray-600 text-xs">Programs designed to meet current market demands</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Proven Success Rate</p>
                    <p className="text-gray-600 text-xs">95% of our graduates successfully transition into tech careers</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={`w-full transition-all duration-1000 delay-300 ${storyVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
              <div className="relative mt-6 lg:mt-0 w-full">
                <img 
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80" 
                  alt="Cloud Beam Academy classroom" 
                  className="w-full h-[250px] sm:h-[300px] md:h-[400px] object-cover rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section id="values-section" className="py-12 md:py-20 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-sm text-gray-600 max-w-2xl mx-auto px-4">
              The principles that guide everything we do at Cloud Beam Academy
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
            {values.map((value, index) => {
              const colors = getColorClasses(value.color);
              const delay = index * 100;
              return (
                <div 
                  key={index} 
                  className={`bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-all duration-300 w-full ${valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  <div className={`w-8 h-8 bg-gradient-to-br ${colors.gradient} rounded-lg flex items-center justify-center mb-3`}>
                    <value.icon className="h-4 w-4 text-white" />
                  </div>
                  <h4 className="text-base font-semibold text-slate-900 mb-2">{value.title}</h4>
                  <p className="text-gray-600 leading-relaxed text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-12 md:py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-8">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              What We Do
            </h2>
            <p className="text-sm text-gray-600 max-w-2xl mx-auto px-4">
              Our comprehensive approach combines technical training, career development, and community support
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {whatWeDo.map((item, index) => {
              const colors = getColorClasses(item.color);
              const delay = index * 150;
              return (
                <div 
                  key={index} 
                  className={`bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-all duration-300 w-full ${valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  <div className={`w-8 h-8 bg-gradient-to-br ${colors.gradient} rounded-lg flex items-center justify-center mb-3`}>
                    <item.icon className="h-4 w-4 text-white" />
                  </div>
                  <h4 className="text-base font-semibold text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600 leading-relaxed text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact-section" className="py-12 md:py-20 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              Our Impact
            </h2>
            <p className="text-sm text-gray-600 max-w-2xl mx-auto px-4">
              We measure success through student outcomes, career advancement, and positive community impact
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            {impactMetrics.map((metric, index) => {
              const delay = index * 150;
              return (
                <div 
                  key={index} 
                  className={`bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-all duration-300 w-full ${impactVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-3">
                    <metric.icon className="h-4 w-4 text-white" />
                  </div>
                  <h4 className="text-base font-semibold text-slate-900 mb-2">{metric.metric}</h4>
                  <p className="text-gray-600 leading-relaxed text-sm">{metric.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities-section" className="py-12 md:py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-center w-full">
            <div className={`w-full transition-all duration-1000 ${facilitiesVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
              <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1.5 mb-4">
                <Map className="h-4 w-4 text-blue-600" />
                <span className="text-xs font-semibold text-blue-600 tracking-wide">OUR FACILITIES</span>
              </div>

              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                Modern Learning Environment
              </h2>
              
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                Our state-of-the-art learning facility is equipped with modern computer labs, high-speed internet, and collaborative workspaces designed to foster creativity and innovation.
              </p>

              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Modern Computer Labs</p>
                    <p className="text-gray-600 text-xs">Fully equipped with latest hardware and software</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Collaborative Spaces</p>
                    <p className="text-gray-600 text-xs">Designed for team projects and group learning</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Online Learning Platform</p>
                    <p className="text-gray-600 text-xs">Access course materials and resources anytime</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={`w-full transition-all duration-1000 delay-300 ${facilitiesVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
              <div className="relative mt-6 lg:mt-0 w-full">
                <img 
                  src="https://images.unsplash.com/photo-1495465798138-718f86d1a4bc?w=800&q=80" 
                  alt="Modern learning facilities" 
                  className="w-full h-[250px] sm:h-[300px] md:h-[400px] object-cover rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-48 h-48 md:w-96 md:h-96 bg-blue-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 md:w-96 md:h-96 bg-purple-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
            <Trophy className="h-4 w-4 text-white" />
            <span className="text-xs font-semibold text-white tracking-wide">START YOUR JOURNEY</span>
          </div>
          
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 md:mb-6">
            Ready to Transform Your Career?
          </h2>
          
          <p className="text-sm md:text-base text-gray-300 max-w-2xl mx-auto mb-6 md:mb-8 leading-relaxed">
            Join hundreds of students who have successfully launched their tech careers with Cloud Beam Academy. Your future in technology starts here.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
            <button className="group bg-white text-slate-900 hover:bg-gray-100 px-6 py-3 md:px-8 md:py-4 rounded-lg font-semibold text-sm md:text-base transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center space-x-2">
              <span>Explore Our Courses</span>
              <ArrowRight className="h-4 w-4 md:h-5 md:w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="group bg-transparent border-2 border-white text-white hover:bg-white hover:text-slate-900 px-6 py-3 md:px-8 md:py-4 rounded-lg font-semibold text-sm md:text-base transition-all duration-300">
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}