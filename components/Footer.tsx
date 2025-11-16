'use client';

import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
    const footerSections = [
        {
            title: 'Contact Info',
            links: [
                { icon: MapPin, text: 'PO Box CT16122 Collins Street West, Victoria 8007, Australia' },
                { icon: Phone, text: '+212 522 123 456' },
                { icon: Mail, text: 'contact@MoroccoSpirit.com' }
            ]
        },
        {
            title: 'Company',
            links: [
                'About us',
                'Careers',
                'Terms of Use',
                'Privacy Statement',
                'Give Us Feedbacks'
            ]
        },
        {
            title: 'Other Services',
            links: [
                'Investor Relations',
                'Rewards Program',
                'PointsPLUS',
                'Partners',
                'List My Hotel'
            ]
        },
        {
            title: 'Support',
            links: [
                'Account',
                'Legal',
                'Contact',
                'Affiliate Program',
                'Privacy Policy'
            ]
        }
    ];

    return (
        <footer className="bg-gray-50 text-gray-900">
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <div className="text-2xl font-bold mb-4">
                            Morocco<span className="text-red-500">Spirit</span>.com
                        </div>
                        <p className="text-gray-600 mb-6 max-w-md">
                            Your trusted partner for discovering the beauty of Morocco. From the Sahara Desert to the Atlantic coast, we bring you the best travel experiences.
                        </p>

                        {/* Newsletter */}
                        <div className="mb-6">
                            <h3 className="font-semibold mb-3">Mailing List</h3>
                            <p className="text-gray-600 text-sm mb-3">Sign up for our mailing list to get latest updates and offers.</p>
                            <div className="flex">
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    className="flex-1 px-4  py-2 bg-gray-100 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <button className="bg-sky-600 px-4 py-2 rounded-r-lg hover:bg-sky-400 transition-colors">
                                    <Mail className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex space-x-4">
                            {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    className="w-10 h-10 bg-sky-600 rounded-lg flex items-center justify-center hover:bg-sky-500 transition-colors"
                                >
                                    <Icon className="w-5 h-5 text-white" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Footer Links */}
                    {footerSections.map((section, index) => (
                        <div key={index}>
                            <h3 className="font-semibold mb-4">{section.title}</h3>
                            <ul className="space-y-2">
                                {section.links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        {typeof link === 'string' ? (
                                            <a href="#" className="text-gray-600 hover:text-white transition-colors text-sm">
                                                {link}
                                            </a>
                                        ) : (
                                            <div className="flex items-start space-x-2 text-gray-600 text-sm">
                                                <link.icon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                                <span>{link.text}</span>
                                            </div>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 mt-12 pt-8 text-center">
                    <p className="text-gray-600 text-sm">
                        © {new Date().getFullYear()} MoroccoSpirit.com. All rights reserved
                    </p>
                </div>
            </div>
        </footer>
    );
}