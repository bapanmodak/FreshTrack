import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router';

const Footer = () => {

    return (
        <footer className="bg-gray-800 text-gray-300 pt-12 pb-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* About App */}
                    <div className="space-y-4">
                        <h1 className="text-xl font-semibold text-white">Food Expiry Tracker</h1>
                        <p className="text-sm leading-relaxed">
                            Stop food waste and live a healthier life with our app. Easily track your food expiry dates.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h1 className="text-xl font-semibold text-white">Quick Links</h1>
                        <ul className="space-y-2 text-sm">
                            <li><Link className="hover:text-indigo-400 transition-colors">About Us</Link></li>
                            <li><Link className="hover:text-indigo-400 transition-colors">Features</Link></li>
                            <li><Link className="hover:text-indigo-400 transition-colors">Contact</Link></li>
                            <li><Link className="hover:text-indigo-400 transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h1 className="text-xl font-semibold text-white">Contact Info</h1>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center">
                                <MapPin size={18} className="mr-3 text-indigo-400 flex-shrink-0" />
                                <span>123 Main Street, Dhaka, Bangladesh</span>
                            </li>
                            <li className="flex items-center">
                                <Mail size={18} className="mr-3 text-indigo-400 flex-shrink-0" />
                                <Link className="hover:text-indigo-400 transition-colors">info@foodtracker.com</Link>
                            </li>
                            <li className="flex items-center">
                                <Phone size={18} className="mr-3 text-indigo-400 flex-shrink-0" />
                                <Link className="hover:text-indigo-400 transition-colors">+88 01234 567890</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div className="space-y-4">
                        <h1 className="text-xl font-semibold text-white">Follow Us</h1>
                        <div className="flex space-x-4">
                            <a href="https://facebook.com" aria-label="Facebook" className="text-gray-400 hover:text-indigo-400">
                                <Facebook size={24} />
                            </a>
                            <a href="https://twitter.com" aria-label="Twitter" className="text-gray-400 hover:text-indigo-400">
                                <Twitter size={24} />
                            </a>
                            <a href="https://instagram.com" aria-label="Instagram" className="text-gray-400 hover:text-indigo-400">
                                <Instagram size={24} />
                            </a>
                            <a href="https://linkedin.com" aria-label="LinkedIn" className="text-gray-400 hover:text-indigo-400">
                                <Linkedin size={24} />
                            </a>
                        </div>
                        <p className="text-sm mt-4">Follow us for the latest updates and tips.</p>
                    </div>
                </div>

                {/* Copyright Section */}
                <div className="border-t border-gray-700 pt-8 text-center">
                    <p className="text-sm">
                        &copy; 2025 Food Expiry Tracker. All rights reserved.
                    </p>
                    <p className="text-xs mt-1 text-gray-500">
                        An initiative by <Link className="hover:text-indigo-400 underline">Food Expiry Tracker</Link>.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
