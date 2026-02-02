import React from 'react';
import { Link } from 'react-router-dom';

interface ThreeColumnBannersProps {
    banners: {
        title: string;
        imageUrl: string;
        link: string;
    }[];
}

const ThreeColumnBanners: React.FC<ThreeColumnBannersProps> = ({ banners }) => {
    if (!banners || banners.length === 0) return null;

    // Ensure we display up to 3 banners
    const displayBanners = banners.slice(0, 3);

    return (
        <section className="w-full py-10 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {displayBanners.map((banner, index) => (
                        <Link
                            key={index}
                            to={banner.link || '#'}
                            className="group relative block overflow-hidden rounded-3xl aspect-square md:aspect-[3/4] lg:aspect-square"
                        >
                            <div className="w-full h-full overflow-hidden">
                                <img
                                    src={banner.imageUrl}
                                    alt={banner.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300 pointer-events-none"></div>

                            {/* Title Overlay at bottom-center or center based on the provided image style, 
                  the user image shows bottom centered text. */}
                            <div className="absolute bottom-8 left-0 right-0 text-center z-10 p-4">
                                <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter drop-shadow-lg transform transition-transform duration-300 group-hover:-translate-y-2">
                                    {banner.title}
                                </h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ThreeColumnBanners;
