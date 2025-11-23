
import LinkManager from '@/components/LinkManager';
import LinkCard from '@/components/LinkCard';
import { getLinks } from '../actions';

export const metadata = {
    title: 'Link Collection | Supermemory',
    description: 'A collection of useful links.',
};

export default async function LinksPage() {
    const links = await getLinks();

    return (
        <main className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-blue-500/30">
            <div className="container mx-auto max-w-5xl px-4 py-12">
                <div className="mb-12 text-center">
                    <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        Link Collection
                    </h1>
                    <p className="text-lg text-zinc-400">
                        Save and organize your favorite links in one place.
                    </p>
                </div>

                <LinkManager />

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {links.map((link) => (
                        <LinkCard key={link._id} link={link} />
                    ))}
                </div>

                {links.length === 0 && (
                    <div className="mt-12 text-center text-zinc-500">
                        <p>No links yet. Add one above!</p>
                    </div>
                )}
            </div>
        </main>
    );
}
