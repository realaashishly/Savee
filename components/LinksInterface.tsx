'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, X, Folder, FolderPlus, Trash2, Edit2, AlertTriangle } from 'lucide-react';
import { createFolder, deleteFolder, renameFolder } from '@/app/actions';
import { LinkResource, useLinks } from '@/hook/useLinks';


// --- MAIN COMPONENT ---
const LinksInterface = () => {
    const { folders, isLoading, error } = useLinks();
    const [loading, setLoading] = useState(false);

    // Dialog States
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [createInput, setCreateInput] = useState('');

    const [renamingFolder, setRenamingFolder] = useState<{ id: string, name: string } | null>(null);
    const [renameInput, setRenameInput] = useState('');

    const [deletingFolder, setDeletingFolder] = useState<{ id: string, name: string } | null>(null);

    // --- 1. HANDLE CREATE ---
    const handleCreate = async () => {
        if (!createInput.trim()) return;
        setLoading(true);
        try {
            const res = await createFolder(createInput);
            if (res.success) {
                setShowCreateModal(false);
                setCreateInput('');
                window.location.reload(); // Refresh to show new folder
            } else alert(res.error);
        } catch (e) { alert('Error creating folder'); }
        setLoading(false);
    };

    // --- 2. HANDLE RENAME ---
    const handleRename = async () => {
        if (!renamingFolder || !renameInput.trim()) return;
        setLoading(true);
        try {
            const res = await renameFolder(renamingFolder.id, renameInput);
            if (res.success) {
                setRenamingFolder(null);
                setRenameInput('');
                window.location.reload();
            } else alert(res.error);
        } catch (e) { alert('Error renaming folder'); }
        setLoading(false);
    };

    // --- 3. HANDLE DELETE ---
    const handleDelete = async () => {
        if (!deletingFolder) return;
        setLoading(true);
        try {
            const res = await deleteFolder(deletingFolder.id);
            if (res.success) {
                setDeletingFolder(null);
                window.location.reload();
            }
            else alert(res.error);
        } catch (e) { alert('Error deleting folder'); }
        setLoading(false);
    };




    return (
        <div className="p-6 md:p-12 max-w-[1800px] mx-auto min-h-screen bg-black text-white font-mono selection:bg-cyan-500/30">

            {/* Header */}
            <header className="mb-12 border-b border-white/10 pb-6 flex justify-between items-end">
                <div>
                    <h1 className="text-5xl font-bold text-white mb-2 tracking-tighter font-outfit">FOLDERS</h1>
                    <p className="text-cyan-500 tracking-widest uppercase text-xs">Network Nodes</p>
                </div>
                <button onClick={() => setShowCreateModal(true)} className="bg-neutral-900 border border-white/20 text-white px-6 py-3 font-bold text-xs uppercase tracking-widest hover:border-cyan-500 hover:text-cyan-500 transition-colors flex items-center gap-2">
                    <FolderPlus size={16} /> NEW FOLDER
                </button>
            </header>

            {/* Folder Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {folders.map(folder => {

                    return (
                        <Link
                            key={folder._id}
                            href={`/f/${folder._id}/${folder.name}`}

                            className="group relative block">
                            <div className="bg-neutral-900/50 backdrop-blur-md border border-white/10 p-8 hover:border-cyan-500 hover:bg-white/5 transition-all relative text-left w-full h-full min-h-[180px] flex flex-col justify-between">
                                <div>
                                    <Folder size={32} className="text-neutral-600 mb-4 group-hover:text-cyan-500 transition-colors" />
                                    <h3 className="text-xl font-bold text-white font-outfit uppercase mb-1 break-all">{folder.name}</h3>
                                    <p className="text-xs text-neutral-500 font-mono uppercase tracking-widest">{folder.links.length} Nodes</p>
                                </div>

                                {/* Hover Actions */}
                                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            setRenameInput(folder.name);
                                            setRenamingFolder({ id: folder._id, name: folder.name });
                                        }}
                                        className="p-2 hover:text-cyan-400 text-neutral-400 bg-black/50 rounded hover:bg-black transition-colors"
                                    >
                                        <Edit2 size={14} />
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            setDeletingFolder({ id: folder._id, name: folder.name });
                                        }}
                                        className="p-2 hover:text-red-500 text-neutral-400 bg-black/50 rounded hover:bg-black transition-colors"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>

            {/* --- MODALS SECTION --- */}

            {/* 1. Create Modal */}
            {showCreateModal && (
                <ModalBase onClose={() => setShowCreateModal(false)} title="Create Node">
                    <Input label="Folder Name" value={createInput} onChange={setCreateInput} onEnter={handleCreate} />
                    <ActionButton onClick={handleCreate} loading={loading} text="CREATE FOLDER" />
                </ModalBase>
            )}

            {/* 2. Rename Modal */}
            {renamingFolder && (
                <ModalBase onClose={() => setRenamingFolder(null)} title="Rename Protocol">
                    <Input label="New Designation" value={renameInput} onChange={setRenameInput} onEnter={handleRename} />
                    <ActionButton onClick={handleRename} loading={loading} text="CONFIRM RENAME" />
                </ModalBase>
            )}

            {/* 3. Delete Modal */}
            {deletingFolder && (
                <ModalBase onClose={() => setDeletingFolder(null)} title="System Warning">
                    <div className="flex gap-4 bg-red-900/10 border border-red-900/30 p-4 mb-4">
                        <AlertTriangle className="text-red-500 shrink-0" size={24} />
                        <p className="text-neutral-400 text-xs">
                            Permanently delete <span className="text-white font-bold">"{deletingFolder.name}"</span> and all its contents?
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={() => setDeletingFolder(null)} className="flex-1 border border-neutral-700 py-3 text-xs font-bold hover:border-white">CANCEL</button>
                        <button onClick={handleDelete} disabled={loading} className="flex-1 bg-red-900/20 text-red-500 border border-red-900/50 py-3 text-xs font-bold hover:bg-red-500 hover:text-black">
                            {loading ? 'DELETING...' : 'CONFIRM DELETE'}
                        </button>
                    </div>
                </ModalBase>
            )}
        </div>
    );
};

// --- HELPER UI COMPONENTS ---

const ModalBase = ({ children, onClose, title }: any) => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
        <div className="bg-[#0d0d0d] border border-cyan-500/30 p-8 w-full max-w-md relative shadow-2xl">
            <button onClick={onClose} className="absolute top-4 right-4 text-neutral-500 hover:text-white"><X size={20} /></button>
            <h2 className="text-xl font-bold text-white mb-6 font-mono uppercase tracking-widest">{title}</h2>
            {children}
        </div>
    </div>
);

const Input = ({ label, value, onChange, onEnter }: any) => (
    <div>
        <label className="block text-[10px] text-cyan-500 uppercase mb-1">{label}</label>
        <input
            autoFocus
            className="w-full bg-black border border-neutral-800 p-3 text-white text-xs outline-none focus:border-cyan-500 transition-colors"
            value={value}
            onChange={e => onChange(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && onEnter()}
        />
    </div>
);

const ActionButton = ({ onClick, loading, text }: any) => (
    <button onClick={onClick} disabled={loading} className="w-full bg-cyan-900/20 text-cyan-400 border border-cyan-500/50 py-3 font-bold uppercase text-xs hover:bg-cyan-500 hover:text-black transition-all mt-4 disabled:opacity-50">
        {loading ? 'PROCESSING...' : text}
    </button>
);

export default LinksInterface;