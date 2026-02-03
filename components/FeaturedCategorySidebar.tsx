import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { Product } from '../types';

interface FeaturedCategorySidebarProps {
    title: string;
    products: Product[];
    viewAllLink: string;
    banner?: {
        title: string;
        description: string;
        imageUrl: string;
        buttonText: string;
        link: string;
    };
}

const FeaturedCategorySidebar: React.FC<FeaturedCategorySidebarProps> = ({
    title,
    products,
    viewAllLink,
    banner
}) => {
    if (!products.length) return null;

    return (
        <section className="w-full py-6 md:py-10 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="mb-8 border-b border-gray-100 pb-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl md:text-3xl font-bold md:font-black text-slate-800 tracking-tight capitalize md:uppercase">{title}</h2>
                        <Link
                            to={viewAllLink}
                            className="group flex items-center gap-2 text-[10px] md:text-xs font-bold md:font-black uppercase tracking-widest text-orange-600 md:text-gray-500 hover:text-black transition-colors"
                        >
                            View All Items
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                    <div className="h-1 w-20 bg-orange-600 mt-2 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 h-auto">
                    {/* Sidebar Banner */}
                    <div className="lg:col-span-1 relative group overflow-hidden rounded-2xl aspect-video lg:aspect-auto h-auto lg:h-auto shadow-xl">
                        {banner?.imageUrl ? (
                            <>
                                <img
                                    src={banner.imageUrl}
                                    alt={banner.title || title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 text-center items-center">
                                    {banner.description && (
                                        <span className="text-white/80 text-xs font-bold uppercase tracking-[0.2em] mb-2">{banner.description}</span>
                                    )}
                                    <h3 className="text-3xl font-black text-white uppercase leading-none mb-6">{banner.title || title}</h3>

                                    <Link
                                        to={banner.link || viewAllLink}
                                        className="bg-orange-600 text-white px-6 py-2 md:px-8 md:py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-orange-700 transition-all hover:shadow-lg hover:shadow-orange-600/30 transform hover:-translate-y-1 w-auto md:w-full min-w-[120px]"
                                    >
                                        {banner.buttonText || 'Buy Now'}
                                    </Link>
                                </div>
                            </>
                        ) : (
                            <div className="w-full h-full bg-slate-100 flex items-center justify-center text-gray-400 font-bold">
                                No Banner Image
                            </div>
                        )}
                    </div>

                    {/* Product Grid */}
                    <div className="lg:col-span-4">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                            {products.slice(0, 8).map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturedCategorySidebar;
