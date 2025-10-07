
import React from 'react';
import { EnvelopeIcon, PhoneIcon, MapPinIcon, ClockIcon } from '../components/Icons';

const ContactPage: React.FC = () => {
    return (
        <div className="bg-brand-50/50">
            <div className="container mx-auto px-6 py-16">
                <div className="text-center mb-12">
                     <div className="inline-block bg-brand-100 text-brand-700 p-4 rounded-full mb-4">
                        <EnvelopeIcon className="w-8 h-8" />
                    </div>
                    <h1 className="text-4xl font-bold text-gray-800">Get in Touch</h1>
                    <p className="text-gray-500 mt-2">Have questions about events? We're here to help.</p>
                </div>

                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
                    {/* Form Section */}
                    <div className="md:col-span-2 bg-white/80 border border-brand-100 backdrop-blur-sm p-8 rounded-2xl shadow-sm">
                        <h3 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h3>
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                                <input type="text" placeholder="Enter your full name" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-brand-500 focus:border-brand-500"/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number / Student ID</label>
                                <input type="text" placeholder="e.g., CS21B001" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-brand-500 focus:border-brand-500"/>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                                <input type="email" placeholder="your.email@college.edu" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-brand-500 focus:border-brand-500"/>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Related Event (Optional)</label>
                                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-brand-500 focus:border-brand-500 bg-white">
                                    <option>Select an event (optional)</option>
                                    <option>TechFest 2024</option>
                                    <option>Digital Marketing Workshop</option>
                                </select>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Your Message *</label>
                                <textarea placeholder="Please describe your question or concern in detail..." rows={5} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-brand-500 focus:border-brand-500"></textarea>
                            </div>
                            <div className="md:col-span-2">
                                <button type="submit" className="w-full bg-brand-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-brand-700 transition-colors">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Info Section */}
                    <div className="space-y-8">
                        <div className="bg-white/80 border border-brand-100 backdrop-blur-sm p-6 rounded-2xl shadow-sm">
                            <h4 className="text-xl font-bold text-gray-800 mb-4">Contact Information</h4>
                            <div className="space-y-4 text-gray-600">
                                <div className="flex items-start"><EnvelopeIcon className="text-cyan-500 mt-1 mr-3 flex-shrink-0" /><p>events@college.edu<br/><span className="text-sm text-gray-400">Primary contact email</span></p></div>
                                <div className="flex items-start"><PhoneIcon className="text-cyan-500 mt-1 mr-3 flex-shrink-0" /><p>+1 (555) 123-4567<br/><span className="text-sm text-gray-400">Mon-Fri, 9 AM - 5 PM</span></p></div>
                                <div className="flex items-start"><MapPinIcon className="text-cyan-500 mt-1 mr-3 flex-shrink-0" /><p>Student Activities Center<br/><span className="text-sm text-gray-400">Room 205, Campus Building</span></p></div>
                                <div className="flex items-start"><ClockIcon className="text-cyan-500 mt-1 mr-3 flex-shrink-0" /><p>Office Hours<br/><span className="text-sm text-gray-400">Mon-Fri 9 AM - 5 PM<br/>Sat 10 AM - 2 PM</span></p></div>
                            </div>
                        </div>
                         <div className="bg-white/80 border border-brand-100 backdrop-blur-sm p-6 rounded-2xl shadow-sm">
                            <h4 className="text-xl font-bold text-gray-800 mb-4">Quick Help</h4>
                             <ul className="space-y-2 text-sm text-cyan-700 list-disc list-inside">
                                <li>How do I register for events?</li>
                                <li>Can I cancel my registration?</li>
                                <li>What if an event is full?</li>
                                <li>Are events free for students?</li>
                                <li>How do I join the organizing team?</li>
                             </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
