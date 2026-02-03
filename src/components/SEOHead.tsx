import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
}

const SEOHead: React.FC<SEOHeadProps> = ({
    title = 'AIvise | Mastering Human-AI Symbiosis',
    description = 'AIvise empowers researchers and enterprises to navigate the AI age through the "Centaur" methodology—combining Artificial Intelligence with Human Intelligence.',
    image = '/og-image.jpg', // TODO: Add default OG image
    url = 'https://szcai1998-github-io.vercel.app/',
}) => {
    const fullTitle = title === 'AIvise | Mastering Human-AI Symbiosis' ? title : `${title} | AIvise`;

    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta name="viewport" content="width=device-width, initial-scale=1" />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={url} />
            <meta property="twitter:title" content={fullTitle} />
            <meta property="twitter:description" content={description} />
            <meta property="twitter:image" content={image} />
        </Helmet>
    );
};

export default SEOHead;
