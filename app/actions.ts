'use server';

import dbConnect from '@/lib/db';
import FolderModel from '@/lib/models/Link';
import * as cheerio from 'cheerio';
import { revalidatePath } from 'next/cache';
import mongoose from 'mongoose';

// --- Folder Actions ---

export async function createFolder(folderName: string) {
    await dbConnect();
    try {
        const newFolder = await FolderModel.create({ name: folderName, links: [] });
        revalidatePath('/');
        return { success: true, data: JSON.parse(JSON.stringify(newFolder)) };
    } catch (e) {
        return { success: false, error: 'Folder already exists' };
    }
}

export async function deleteFolder(folderId: string) {
    await dbConnect();
    try {
        await FolderModel.findByIdAndDelete(folderId);
        revalidatePath('/');
        return { success: true };
    } catch (error) {
        console.error('Error deleting folder:', error);
        return { success: false, error: 'Failed to delete folder' };
    }
}

export async function renameFolder(folderId: string, newName: string) {
    await dbConnect();
    try {
        await FolderModel.findByIdAndUpdate(folderId, { name: newName });
        revalidatePath('/');
        return { success: true };
    } catch (error) {
        console.error('Error renaming folder:', error);
        return { success: false, error: 'Failed to rename folder' };
    }
}

export async function getFolders() {
    try {
        await dbConnect();
        const folders = await FolderModel.find({}).sort({ createdAt: -1 }).lean();
        return JSON.parse(JSON.stringify(folders));
    } catch (error) {
        console.error('Error fetching folders:', error);
        return [];
    }
}

// --- Link Actions (Nested inside Folders) ---

export async function addLink(formData: FormData) {
    const folderId = formData.get('folderId') as string;
    const url = formData.get('url') as string;
    const manualTitle = formData.get('title') as string;

    if (!folderId || !url) {
        return { success: false, error: 'Folder ID and URL are required' };
    }

    try {
        await dbConnect();

        let title = manualTitle;
        let description = '';
        let imageUrl = '';

        try {
            const response = await fetch(url, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'
                }
            });
            const html = await response.text();
            const $ = cheerio.load(html);

            const fetchedTitle = $('meta[property="og:title"]').attr('content') || $('title').text() || '';
            description = $('meta[property="og:description"]').attr('content') || $('meta[name="description"]').attr('content') || '';
            imageUrl = $('meta[property="og:image"]').attr('content') || '';

            const youtubeId = getYouTubeVideoId(url);
            if (youtubeId) {
                imageUrl = `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
            }

            if (!title) {
                title = fetchedTitle;
            }
        } catch (fetchError) {
            console.error('Error fetching metadata:', fetchError);
            if (!title) title = url;
            const youtubeId = getYouTubeVideoId(url);
            if (youtubeId) {
                imageUrl = `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
            }
        }

        const newLink = {
            title,
            url,
            description,
            image: imageUrl,
        };

        await FolderModel.findByIdAndUpdate(
            folderId,
            { $push: { links: newLink } }
        );

        revalidatePath('/');
        revalidatePath(`/f/${folderId}`);
        return { success: true };
    } catch (error) {
        console.error('Error adding link:', error);
        return { success: false, error: 'Failed to add link' };
    }
}

export async function deleteLink(folderId: string, linkId: string) {
    try {
        await dbConnect();
        await FolderModel.findByIdAndUpdate(
            folderId,
            { $pull: { links: { _id: linkId } } }
        );
        revalidatePath('/');
        revalidatePath(`/f/${folderId}`);
        return { success: true };
    } catch (error) {
        console.error('Error deleting link:', error);
        return { success: false, error: 'Failed to delete link' };
    }
}

export async function updateLink(formData: FormData) {
    const folderId = formData.get('folderId') as string;
    const linkId = formData.get('linkId') as string;
    const url = formData.get('url') as string;
    const title = formData.get('title') as string;

    if (!folderId || !linkId || !url) {
        return { success: false, error: 'Folder ID, Link ID and URL are required' };
    }

    try {
        await dbConnect();

        // Check if URL changed to update image? For now, simple update.
        // If we wanted to update image, we'd need to re-fetch metadata or check YouTube ID again.
        let imageUrl = '';
        const youtubeId = getYouTubeVideoId(url);
        if (youtubeId) {
            imageUrl = `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
        }

        const updateFields: any = {
            "links.$.url": url,
            "links.$.title": title
        };

        if (imageUrl) {
            updateFields["links.$.image"] = imageUrl;
        }

        await FolderModel.updateOne(
            { _id: folderId, "links._id": linkId },
            { $set: updateFields }
        );

        revalidatePath('/');
        revalidatePath(`/f/${folderId}`);
        return { success: true };
    } catch (error) {
        console.error('Error updating link:', error);
        return { success: false, error: 'Failed to update link' };
    }
}

function getYouTubeVideoId(url: string): string | null {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}


