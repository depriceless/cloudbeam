"use client";

import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Star, Quote, Users, Award, Heart } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Johnson",
    course: "Web Development",
    rating: 5,
    text: "Cloud Beam Academy completely transformed my career! I went from zero coding knowledge to landing a frontend developer job in just 6 months. The instructors are incredibly supportive and the curriculum is perfectly structured for beginners.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    date: "3 months ago",
    verified: true
  },
  {
    id: 2,
    name: "Michael Adebayo",
    course: "Python Programming",
    rating: 5,
    text: "The Python course exceeded all my expectations. The practical projects and real-world examples made learning enjoyable and effective. I'm now building automation scripts for my company and saving hours of manual work every week!",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    date: "2 months ago",
    verified: true
  },
  {
    id: 3,
    name: "Chinwe Okoro",
    course: "Graphic Design",
    rating: 5,
    text: "As a complete beginner in design, I was nervous about starting, but the instructors made everything so clear and easy to understand. I've already started getting freelance design clients and building my portfolio!",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chinwe",
    date: "1 month ago",
    verified: true
  },
  {
    id: 4,
    name: "David Thompson",
    course: "Data Analysis",
    rating: 5,
    text: "The Data Analysis course provided exactly the skills I needed to advance in my career. The Excel and SQL training was comprehensive, and the real-world datasets made learning practical and relevant to my job.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    date: "4 months ago",
    verified: true
  },
  {
    id: 5,
    name: "Amina Yusuf",
    course: "Digital Marketing",
    rating: 5,
    text: "I started my own small business and this course taught me everything I needed to market it effectively online. My social media engagement has increased by 300% and I'm getting consistent customers through my digital campaigns!",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amina",
    date: "2 months ago",
    verified: true
  },
  {
    id: 6,
    name: "Grace Okafor",
    course: "Basic Computer Skills",
    rating: 5,
    text: "At 58 years old, I was afraid of technology, but this course changed everything! The patient instructors and step-by-step approach helped me gain confidence with computers. I can now use email, create documents, and even help my grandchildren with their homework!",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Grace",
    date: "3 months ago",
    verified: true
  },
  {
    id: 7,
    name: "Emmanuel Chukwu",
    course: "Web Development",
    rating: 5,
    text: "The project-based learning approach is brilliant. By building real websites throughout the course, I had a strong portfolio ready by graduation. I received multiple job offers before even completing the program!",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emmanuel",
    date: "5 months ago",
    verified: true
  },
  {
    id: 8,
    name: "Jennifer Smith",
    course: "Graphic Design",
    rating: 5,
    text: "The one-on-one feedback from instructors was invaluable. They didn't just teach software skills - they taught design thinking and creativity. I've completely transformed my approach to visual communication.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer",
    date: "2 months ago",
    verified: true
  }
];

const STATS = [
  { number: "500+", label: "Students Trained" },
  { number: "4.9/5", label: "Average Rating" },
  { number: "98%", label: "Completion Rate" },
  { number: "50+", label: "Career Transitions" }
];

export default function TestimonialsPage() {
  return (
    <>
      <Header />
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-blue-800 text-white pt-35 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Student Success Stories
              </h1>
              <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
                Hear from our students who transformed their careers and lives through Cloud Beam Academy
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto">
              {STATS.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-blue-200 text-sm md:text-base">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial) => (
              <div 
                key={testimonial.id}
                className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full border-2 border-blue-100"
                    />
                    <div>
                      <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                      <p className="text-sm text-blue-600">{testimonial.course}</p>
                    </div>
                  </div>
                  <Quote className="w-6 h-6 text-blue-200 flex-shrink-0" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  {testimonial.verified && (
                    <span className="ml-2 text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
                      Verified
                    </span>
                  )}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-600 leading-relaxed mb-4">
                  "{testimonial.text}"
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-sm text-gray-500">{testimonial.date}</span>
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 text-gray-400 hover:text-red-500 transition-colors">
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Start Your Success Story?
              </h2>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Join hundreds of students who have transformed their careers with Cloud Beam Academy. 
                Your journey to tech mastery starts here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3 bg-white text-blue-600 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg">
                  View All Courses
                </button>
                <button className="px-8 py-3 border-2 border-white text-white rounded-full font-bold hover:bg-white/10 transition-colors">
                  Contact Admissions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}