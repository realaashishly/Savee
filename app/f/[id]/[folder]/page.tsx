'use client'
import { addLink, deleteLink, updateLink } from '@/app/actions';
import { LinkResource, useLinks } from '@/hook/useLinks'
import { ArrowRight, ExternalLink, Pencil, Plus, Trash2, X } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function page() {
    const { folders, setFolders } = useLinks();
    const [showEmbedModal, setShowEmbedModal] = useState(false);
    const [editingLink, setEditingLink] = useState<LinkResource | null>(null);

    // Form state
    const [formData, setFormData] = useState({ url: '', title: '' });
    const [loading, setLoading] = useState(false);

    const params = useParams();
    const folderId = params.id as string;
    const folderName = decodeURIComponent(params.folder as string);

    // Find the current folder from the list
    const currentFolder = folders.find(f => f._id === folderId);

    const openAddModal = () => {
        setEditingLink(null);
        setFormData({ url: '', title: '' });
        setShowEmbedModal(true);
    };

    const openEditModal = (e: React.MouseEvent, link: LinkResource) => {
        e.preventDefault();
        e.stopPropagation();
        setEditingLink(link);
        setFormData({ url: link.url, title: link.title });
        setShowEmbedModal(true);
    };

    const handleSaveLink = async () => {
        if (!formData.url) return;

        setLoading(true);
        const data = new FormData();
        data.append('folderId', folderId);
        data.append('url', formData.url);
        data.append('title', formData.title);

        try {
            if (editingLink) {
                data.append('linkId', editingLink._id);
                const result = await updateLink(data);
                if (result.success) {
                    setShowEmbedModal(false);
                    // Optimistic update
                    setFolders(prev => prev.map(f => {
                        if (f._id === folderId) {
                            return {
                                ...f,
                                links: f.links.map(l => l._id === editingLink._id ? { ...l, ...formData } : l)
                            };
                        }
                        return f;
                    }));
                    window.location.reload(); // Reload to get updated metadata/image if changed
                } else {
                    alert('Failed to update link');
                }
            } else {
                const result = await addLink(data);
                if (result.success) {
                    setShowEmbedModal(false);
                    window.location.reload(); // Reload to see new link
                } else {
                    alert('Failed to add link');
                }
            }
        } catch (error) {
            console.error(error);
            alert('An error occurred');
        }
        setLoading(false);
    };

    const handleDeleteLink = async (linkId: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (!confirm('Are you sure you want to delete this link?')) return;

        try {
            const result = await deleteLink(folderId, linkId);
            if (result.success) {
                setFolders(prev => prev.map(f => {
                    if (f._id === folderId) {
                        return {
                            ...f,
                            links: f.links.filter(l => l._id !== linkId)
                        };
                    }
                    return f;
                }));
            } else {
                alert('Failed to delete link');
            }
        } catch (error) {
            console.error(error);
            alert('An error occurred deleting the link');
        }
    };

    if (!currentFolder && folders.length > 0) {
        return <div className="p-12 text-white">Folder not found</div>;
    }

    return (
        <div className='p-6 md:p-12 max-w-[1800px] mx-auto w-full relative min-h-screen bg-black text-white font-mono selection:bg-cyan-500/30'>
            <header className="mb-12 border-b border-white/10 pb-6 flex justify-between items-end">
                <div>
                    <h1 className="text-5xl font-bold text-white mb-2 tracking-tighter font-outfit uppercase">{folderName}</h1>
                    <p className="text-cyan-500 tracking-[0.3em] uppercase text-xs font-mono">Network Nodes</p>
                </div>
                <button
                    onClick={openAddModal}
                    className="bg-white text-black px-6 py-3 font-bold text-xs uppercase tracking-widest hover:bg-cyan-400 transition-colors flex items-center gap-2 clip-corner-tr"
                >
                    <Plus size={16} /> NEW LINK
                </button>
            </header>

            <div className="animate-in slide-in-from-right-4">

                <div className="flex items-center justify-between mb-8">
                    <Link href="/"
                        className="text-neutral-500 hover:text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2"
                    >
                        <ArrowRight size={14} className="rotate-180" /> Back to Folders
                    </Link>
                </div>

                {/* Link Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {currentFolder?.links?.map(link => (
                        <a
                            key={link._id}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative block"
                        >
                            <div className="bg-neutral-900/50 backdrop-blur-md border border-white/10 hover:border-cyan-500 hover:bg-white/5 transition-all relative text-left w-full h-full min-h-[250px] flex flex-col overflow-hidden">
                                {/* Image Cover */}
                                <div className="h-32 w-full bg-neutral-800 relative overflow-hidden">
                                    {link.image ? (
                                        <img src={link.image} alt={link.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-neutral-600">
                                            <ExternalLink size={32} />
                                        </div>
                                    )}
                                </div>

                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-lg font-bold text-white font-outfit uppercase mb-2 line-clamp-2">{link.title}</h3>
                                        <p className="text-xs text-neutral-500 font-mono line-clamp-3">{link.description}</p>
                                    </div>
                                </div>

                                {/* Hover Actions */}
                                <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                                    <button
                                        onClick={(e) => openEditModal(e, link)}
                                        className="p-2 hover:text-cyan-400 text-neutral-400 bg-black/80 rounded hover:bg-black transition-colors"
                                    >
                                        <Edit2 size={14} />
                                    </button>
                                    <button
                                        onClick={(e) => handleDeleteLink(link._id, e)}
                                        className="p-2 hover:text-red-500 text-neutral-400 bg-black/80 rounded hover:bg-black transition-colors"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        </a>
                    ))}

                    {(!currentFolder?.links || currentFolder.links.length === 0) && (
                        <div className="col-span-full text-center py-20 text-neutral-600 font-mono uppercase tracking-widest">
                            No links in this folder yet.
                        </div>
                    )}
                </div>
            </div>

            {/* Add/Edit Modal */}
            {showEmbedModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm">
                    <div className="bg-[#0d0d0d] border border-cyan-500/30 p-8 w-full max-w-md relative clip-corner-all shadow-2xl">
                        <button onClick={() => setShowEmbedModal(false)} className="absolute top-4 right-4 text-neutral-500 hover:text-white">
                            <X size={20} />
                        </button>
                        <h2 className="text-xl font-bold text-white mb-6 font-mono uppercase tracking-widest">
                            {editingLink ? 'Edit Link' : 'Add Link'}
                        </h2>
                        <div className="space-y-4 font-mono">
                            <div>
                                <label className="block text-[10px] text-cyan-500 uppercase mb-1">Title</label>
                                <input
                                    className="w-full bg-black border border-neutral-800 p-3 text-white text-xs outline-none focus:border-cyan-500"
                                    placeholder="Site Name..."
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] text-cyan-500 uppercase mb-1">URL</label>
                                <input
                                    className="w-full bg-black border border-neutral-800 p-3 text-white text-xs outline-none focus:border-cyan-500"
                                    placeholder="https://..."
                                    value={formData.url}
                                    onChange={e => setFormData({ ...formData, url: e.target.value })}
                                />
                            </div>

                            <button
                                onClick={handleSaveLink}
                                disabled={!formData.url || loading}
                                className="w-full bg-cyan-900/20 text-cyan-400 border border-cyan-500/50 py-3 font-bold uppercase text-xs hover:bg-cyan-500 hover:text-black transition-colors mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'SAVING...' : 'SAVE'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

// Helper icon component since Edit2 wasn't imported
import { Edit2 } from 'lucide-react';
