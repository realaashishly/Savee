import React from 'react';
import LinksInterface from '@/components/LinksInterface';
import { getLinks } from './actions';

export const metadata = {
    title: 'Link Collection | Supermemory',
    description: 'A collection of useful links.',
};

export default async function Home() {

    return (
        <main className="min-h-screen bg-black">
            <LinksInterface />
        </main>
    );
}