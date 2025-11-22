"use client";

import React, { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { 
  TrendingUp, Clock, Users, Star, CheckCircle, BookOpen, Award, 
  Target, Download, Play, ChevronDown, Calendar,
  DollarSign, Laptop, MessageCircle, Share2, Heart, Search, Megaphone
} from 'lucide-react';

// This would come from your database/CMS in production
const COURSE_DATA = {
  title: "Digital Marketing Mastery",
  subtitle: "Learn SEO, Social Media, Google Ads & Content Strategy",
  description: "Master the complete digital marketing landscape. Learn SEO, social media marketing, Google Ads, content creation, email marketing, and analytics to grow businesses online and build successful marketing campaigns.",
  
  // Hero Stats
  rating: 4.7,
  totalRatings: 823,
  students: 2457,
  duration: "10 Weeks",
  level: "Beginner to Advanced",
  language: "English",
  lastUpdated: "November 2024",
  
  // Pricing
  price: "₦35,000",
  originalPrice: "₦60,000",
  discount: "42% OFF",
  
  // Instructor
  instructor: {
    name: "Mutiu Ridwan",
    title: "Digital Marketing Strategist & Growth Expert",
    bio: "8+ years driving online growth for businesses. Certified in Google Ads, Facebook Blueprint, and HubSpot. Helped 100+ businesses increase their online revenue through strategic digital marketing.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marketing",
    courses: 6,
    students: 38000,
    rating: 4.8
  },
  
  // What you'll learn
  learningOutcomes: [
    "Master SEO to rank websites higher in Google search results",
    "Create and manage successful social media marketing campaigns",
    "Run effective Google Ads and Facebook Ads campaigns",
    "Develop content strategies that attract and engage audiences",
    "Build email marketing lists and create converting newsletters",
    "Use Google Analytics to track and optimize marketing performance",
    "Create complete digital marketing strategies for businesses",
    "Measure ROI and prove marketing campaign effectiveness"
  ],
  
  // Curriculum
  curriculum: [
    {
      title: "Digital Marketing Fundamentals",
      lectures: 12,
      duration: "3.5 hours",
      lessons: [
        "Introduction to Digital Marketing Landscape",
        "Understanding Customer Journey Funnel",
        "Setting Marketing Goals and KPIs",
        "Digital Marketing Strategy Framework",
        "Competitor Analysis and Market Research"
      ]
    },
    {
      title: "Search Engine Optimization (SEO)",
      lectures: 16,
      duration: "4 hours",
      lessons: [
        "SEO Fundamentals and How Search Works",
        "Keyword Research and Strategy",
        "On-Page SEO Optimization",
        "Technical SEO and Website Structure",
        "Link Building and Off-Page SEO"
      ]
    },
    {
      title: "Social Media Marketing",
      lectures: 14,
      duration: "3.5 hours",
      lessons: [
        "Facebook & Instagram Marketing Strategy",
        "Content Creation for Social Media",
        "Social Media Advertising Campaigns",
        "Community Management and Engagement",
        "Social Media Analytics and Reporting"
      ]
    },
    {
      title: "Google Ads & PPC Advertising",
      lectures: 15,
      duration: "4 hours",
      lessons: [
        "Google Ads Platform Overview",
        "Search Campaign Creation and Optimization",
        "Display Network Advertising",
        "Remarketing and Audience Targeting",
        "PPC Budget Management and ROI Tracking"
      ]
    },
    {
      title: "Content Marketing & Strategy",
      lectures: 13,
      duration: "3.5 hours",
      lessons: [
        "Content Strategy Development",
        "Blog Writing and Content Creation",
        "Email Marketing and Newsletter Strategy",
        "Video Marketing and YouTube Strategy",
        "Content Calendar and Planning"
      ]
    },
    {
      title: "Analytics & Campaign Management",
      lectures: 11,
      duration: "3 hours",
      lessons: [
        "Google Analytics Setup and Configuration",
        "Tracking Conversions and Goals",
        "Marketing Campaign Performance Analysis",
        "A/B Testing and Optimization",
        "Creating Marketing Reports and Dashboards"
      ]
    },
    {
      title: "Real-World Marketing Projects",
      lectures: 10,
      duration: "3 hours",
      lessons: [
        "Complete Business Marketing Plan",
        "Social Media Campaign Execution",
        "SEO Audit and Implementation",
        "Google Ads Campaign Setup",
        "Final Portfolio Presentation"
      ]
    }
  ],
  
  // Requirements
  requirements: [
    "Basic computer and internet skills",
    "No prior marketing experience required",
    "Access to a computer and internet connection",
    "Willingness to learn and practice marketing strategies"
  ],
  
  // Target Audience
  targetAudience: [
    "Beginners wanting to start a career in digital marketing",
    "Small business owners managing their own marketing",
    "Marketing professionals upgrading their digital skills",
    "Entrepreneurs and startup founders",
    "Freelancers offering marketing services",
    "Career switchers entering the marketing field"
  ],
  
  // Features
  features: [
    "Lifetime access to course materials",
    "Certificate of completion",
    "24/7 student support via WhatsApp",
    "Weekly live strategy sessions",
    "Access to marketing tools and templates",
    "Downloadable marketing checklists",
    "Real-world marketing projects",
    "Career guidance and job placement support"
  ]
};

export default function CoursePage() {
  const [openSection, setOpenSection] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState('overview');

  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index);
  };

  return (
    <>
      <Header />
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-blue-800 text-white pt-35 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Course Info */}
              <div className="lg:col-span-2">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-blue-200 mb-3">
                  <a href="/" className="hover:text-white">Home</a>
                  <span>/</span>
                  <a href="/#courses" className="hover:text-white">Courses</a>
                  <span>/</span>
                  <span className="text-white">Digital Marketing</span>
                </div>

                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3">
                  {COURSE_DATA.title}
                </h1>
                <p className="text-base md:text-lg text-blue-100 mb-4">
                  {COURSE_DATA.subtitle}
                </p>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span className="font-bold">{COURSE_DATA.rating}</span>
                    <span className="text-blue-200">({COURSE_DATA.totalRatings.toLocaleString()} ratings)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{COURSE_DATA.students.toLocaleString()} students</span>
                  </div>
                </div>

                {/* Course Stats */}
                <div className="flex flex-wrap gap-3 text-sm">
                  <div className="flex items-center gap-2 bg-blue-700/50 px-3 py-1.5 rounded-lg">
                    <Award className="w-4 h-4" />
                    <span>{COURSE_DATA.level}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-blue-700/50 px-3 py-1.5 rounded-lg">
                    <Clock className="w-4 h-4" />
                    <span>{COURSE_DATA.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-blue-700/50 px-3 py-1.5 rounded-lg">
                    <Calendar className="w-4 h-4" />
                    <span>Updated {COURSE_DATA.lastUpdated}</span>
                  </div>
                </div>
              </div>

              {/* Right Column - Enrollment Card (Desktop) */}
              <div className="hidden lg:block">
                <EnrollmentCard data={COURSE_DATA} />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Enrollment Card */}
        <div className="lg:hidden bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-gray-900">{COURSE_DATA.price}</span>
                  <span className="text-lg text-gray-400 line-through">{COURSE_DATA.originalPrice}</span>
                </div>
                <span className="text-sm text-green-600 font-semibold">{COURSE_DATA.discount}</span>
              </div>
              <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-bold shadow-lg hover:shadow-xl transition-all">
                Enroll Now
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Course Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Tabs */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="flex border-b border-gray-200 overflow-x-auto">
                  {['overview', 'curriculum', 'instructor', 'reviews'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 px-6 py-4 font-semibold text-sm capitalize whitespace-nowrap transition-colors ${
                        activeTab === tab
                          ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                          : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="p-6 md:p-8">
                  {/* Overview Tab */}
                  {activeTab === 'overview' && (
                    <div className="space-y-8">
                      {/* Course Description */}
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Description</h2>
                        <p className="text-gray-600 leading-relaxed">
                          {COURSE_DATA.description}
                        </p>
                      </div>

                      {/* What You'll Learn */}
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">What You'll Learn</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {COURSE_DATA.learningOutcomes.map((outcome, index) => (
                            <div key={index} className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700">{outcome}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Requirements */}
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h2>
                        <ul className="space-y-2">
                          {COURSE_DATA.requirements.map((req, index) => (
                            <li key={index} className="flex items-start gap-3 text-gray-700">
                              <span className="text-blue-600 mt-1">•</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Who This Course Is For */}
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Who This Course Is For</h2>
                        <ul className="space-y-2">
                          {COURSE_DATA.targetAudience.map((audience, index) => (
                            <li key={index} className="flex items-start gap-3 text-gray-700">
                              <Target className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                              <span>{audience}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Curriculum Tab */}
                  {activeTab === 'curriculum' && (
                    <div className="space-y-4">
                      <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Course Curriculum</h2>
                        <p className="text-gray-600">
                          {COURSE_DATA.curriculum.length} sections • {COURSE_DATA.curriculum.reduce((acc, section) => acc + section.lectures, 0)} lectures • {COURSE_DATA.curriculum.reduce((acc, section) => acc + parseFloat(section.duration), 0).toFixed(1)} hours total
                        </p>
                      </div>

                      {COURSE_DATA.curriculum.map((section, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                          <button
                            onClick={() => toggleSection(index)}
                            className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <ChevronDown
                                className={`w-5 h-5 text-gray-600 transition-transform ${
                                  openSection === index ? 'rotate-180' : ''
                                }`}
                              />
                              <div className="text-left">
                                <h3 className="font-bold text-gray-900">{section.title}</h3>
                                <p className="text-sm text-gray-600">
                                  {section.lectures} lectures • {section.duration}
                                </p>
                              </div>
                            </div>
                          </button>

                          {openSection === index && (
                            <div className="p-4 space-y-2 bg-white">
                              {section.lessons.map((lesson, lessonIndex) => (
                                <div key={lessonIndex} className="flex items-center gap-3 py-2">
                                  <Play className="w-4 h-4 text-gray-400" />
                                  <span className="text-gray-700">{lesson}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Instructor Tab */}
                  {activeTab === 'instructor' && (
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Instructor</h2>
                      <div className="flex flex-col md:flex-row gap-6">
                        <img
                          src={COURSE_DATA.instructor.image}
                          alt={COURSE_DATA.instructor.name}
                          className="w-32 h-32 rounded-full border-4 border-blue-100"
                        />
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-gray-900 mb-1">
                            {COURSE_DATA.instructor.name}
                          </h3>
                          <p className="text-blue-600 font-medium mb-4">
                            {COURSE_DATA.instructor.title}
                          </p>
                          
                          <div className="grid grid-cols-3 gap-4 mb-6">
                            <div className="text-center p-4 bg-gray-50 rounded-lg">
                              <div className="text-2xl font-bold text-gray-900">
                                {COURSE_DATA.instructor.rating}
                              </div>
                              <div className="text-sm text-gray-600">Rating</div>
                            </div>
                            <div className="text-center p-4 bg-gray-50 rounded-lg">
                              <div className="text-2xl font-bold text-gray-900">
                                {(COURSE_DATA.instructor.students / 1000).toFixed(0)}K+
                              </div>
                              <div className="text-sm text-gray-600">Students</div>
                            </div>
                            <div className="text-center p-4 bg-gray-50 rounded-lg">
                              <div className="text-2xl font-bold text-gray-900">
                                {COURSE_DATA.instructor.courses}
                              </div>
                              <div className="text-sm text-gray-600">Courses</div>
                            </div>
                          </div>

                          <p className="text-gray-700 leading-relaxed">
                            {COURSE_DATA.instructor.bio}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Reviews Tab */}
                  {activeTab === 'reviews' && (
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-6">Student Reviews</h2>
                      
                      {/* Overall Rating */}
                      <div className="flex items-center gap-8 mb-8 p-6 bg-gray-50 rounded-lg">
                        <div className="text-center">
                          <div className="text-5xl font-bold text-gray-900 mb-2">
                            {COURSE_DATA.rating}
                          </div>
                          <div className="flex items-center gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <div className="text-sm text-gray-600">
                            {COURSE_DATA.totalRatings.toLocaleString()} ratings
                          </div>
                        </div>
                        
                        <div className="flex-1 space-y-2">
                          {[5, 4, 3, 2, 1].map((stars) => (
                            <div key={stars} className="flex items-center gap-3">
                              <span className="text-sm text-gray-600 w-8">{stars}★</span>
                              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-yellow-400"
                                  style={{ width: `${stars === 5 ? 79 : stars === 4 ? 16 : 5}%` }}
                                />
                              </div>
                              <span className="text-sm text-gray-600 w-12">
                                {stars === 5 ? '79%' : stars === 4 ? '16%' : '5%'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sample Reviews */}
                      <div className="space-y-6">
                        {[
                          {
                            name: "Tunde Adebayo",
                            rating: 5,
                            date: "3 weeks ago",
                            comment: "This course transformed my small business! I went from zero online presence to getting consistent customers through Facebook Ads and SEO. The ROI from this course has been incredible!"
                          },
                          {
                            name: "Jennifer Okoro",
                            rating: 5,
                            date: "1 month ago",
                            comment: "As a complete beginner, I landed my first digital marketing job within 2 months of completing this course. The practical projects and real-world strategies are exactly what employers are looking for!"
                          },
                          {
                            name: "Samuel Chukwu",
                            rating: 4,
                            date: "2 weeks ago",
                            comment: "Comprehensive course covering all essential digital marketing channels. The instructor breaks down complex concepts into actionable steps. Would love more advanced content on marketing automation."
                          }
                        ].map((review, index) => (
                          <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0">
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center text-white font-bold">
                                {review.name[0]}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                                  <span className="text-sm text-gray-500">{review.date}</span>
                                </div>
                                <div className="flex items-center gap-1 mb-2">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-4 h-4 ${
                                        i < review.rating
                                          ? 'fill-yellow-400 text-yellow-400'
                                          : 'text-gray-300'
                                      }`}
                                    />
                                  ))}
                                </div>
                                <p className="text-gray-700">{review.comment}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column - Sticky Sidebar (Desktop) */}
            <div className="hidden lg:block">
              <div className="sticky top-24">
                <EnrollmentCard data={COURSE_DATA} />
                
                {/* Course Features */}
                <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="font-bold text-gray-900 mb-4">This Course Includes:</h3>
                  <ul className="space-y-3">
                    {COURSE_DATA.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm text-gray-700">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Share Buttons */}
                <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="font-bold text-gray-900 mb-4">Share This Course</h3>
                  <div className="flex gap-2">
                    <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                      <Share2 className="w-5 h-5 mx-auto text-gray-600" />
                    </button>
                    <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                      <Heart className="w-5 h-5 mx-auto text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

// Enrollment Card Component
function EnrollmentCard({ data }: { data: typeof COURSE_DATA }) {
  return (
    <div className="bg-white rounded-xl shadow-lg border-2 border-gray-200 overflow-hidden">
      {/* Course Preview Image */}
      <div className="relative h-36 bg-gradient-to-br from-pink-500 to-pink-700">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
        </div>
        <div className="absolute top-3 right-3 bg-red-500 text-white px-2.5 py-1 rounded-full text-xs font-bold">
          {data.discount}
        </div>
      </div>

      <div className="p-5">
        {/* Price */}
        <div className="mb-5">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-bold text-gray-900">{data.price}</span>
            <span className="text-lg text-gray-400 line-through">{data.originalPrice}</span>
          </div>
          <p className="text-xs text-red-600 font-semibold">Limited time offer! Ends soon</p>
        </div>

        {/* CTA Buttons */}
        <div className="space-y-2.5">
          <button className="w-full px-5 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-bold text-base shadow-lg hover:shadow-xl transition-all hover:scale-105">
            Enroll Now
          </button>
          <button className="w-full px-5 py-2.5 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-50 transition-colors">
            Add to Wishlist
          </button>
        </div>

        {/* Money-back Guarantee */}
        <div className="mt-5 text-center">
          <p className="text-xs text-gray-600">
            <span className="font-semibold text-green-600">30-Day Money-Back Guarantee</span>
            <br />
            Full refund if you're not satisfied
          </p>
        </div>
      </div>
    </div>
  );
}