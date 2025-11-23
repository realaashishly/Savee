'use client'
import { getFolders } from '@/app/actions';
import { useState, useEffect } from 'react';

export interface LinkResource {
  _id: string;
  title: string;
  url: string;
  description?: string;
  image?: string;
}

export interface FolderResource {
  _id: string;
  name: string;
  links: LinkResource[];
  createdAt: Date;
  updatedAt: Date;
}

export function useLinks() {
  const [folders, setFolders] = useState<FolderResource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLinks = async () => {
      try {
        // Replace this URL with your actual API endpoint
        const response = await getFolders();

        setFolders(response);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setIsLoading(false);
      }
    };

    fetchLinks();
  }, []); // Empty dependency array means this runs once on mount

  return { folders, setFolders, isLoading, error };
}