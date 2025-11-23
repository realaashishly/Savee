'use client';

import React, { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import { addLink } from '@/app/actions';

const LinkManager = () => {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!url) return;

        setLoading(true);
        setError('');

        try {
            const formData = new FormData();
            formData.append('url', url);
            const result = await addLink(formData);

            if (result.success) {
                setUrl('');
            } else {
                setError(result.error || 'Failed to add link');
            }
        } catch (err) {
            setError('An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mb-8">
            <form onSubmit={handleSubmit} className="relative flex items-center">
                <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste a link here..."
                    className="w-full rounded-full bg-zinc-900 border border-zinc-800 px-6 py-4 pr-16 text-zinc-100 placeholder-zinc-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                    required
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="absolute right-2 rounded-full bg-blue-600 p-2 text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
                </button>
            </form>
            {error && <p className="mt-2 text-sm text-red-500 ml-4">{error}</p>}
        </div>
    );
};

export default LinkManager;
