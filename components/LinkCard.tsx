import React from 'react';
import { ExternalLink } from 'lucide-react';

interface LinkCardProps {
    link: {
        _id: string;
        url: string;
        title: string;
        description: string;
        imageUrl: string;
        createdAt: string;
    };
}

const LinkCard: React.FC<LinkCardProps> = ({ link }) => {
    return (
        <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block group relative overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 hover:shadow-lg hover:shadow-zinc-900/50"
        >
            <div className="aspect-video w-full overflow-hidden bg-zinc-950">
                {link.imageUrl ? (
                    <img
                        src={link.imageUrl}
                        alt={link.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-zinc-700">
                        <ExternalLink size={48} />
                    </div>
                )}
            </div>
            <div className="p-4">
                <h3 className="mb-2 text-lg font-semibold text-zinc-100 line-clamp-1 group-hover:text-blue-400 transition-colors">
                    {link.title || link.url}
                </h3>
                <p className="text-sm text-zinc-400 line-clamp-2">
                    {link.description || 'No description available.'}
                </p>
                <div className="mt-4 flex items-center text-xs text-zinc-500">
                    <ExternalLink size={12} className="mr-1" />
                    <span className="truncate">{new URL(link.url).hostname}</span>
                </div>
            </div>
        </a>
    );
};

export default LinkCard;
