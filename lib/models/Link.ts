import mongoose, { Schema, Document, models, model } from 'mongoose';

// --- 1. Define the Interface for TypeScript ---

// The structure of a single Link inside the folder
export interface ILink {
    title: string;
    url: string;
    image?: string;       // Optional
    description?: string; // Optional
    createdAt?: Date;
}

// The structure of the Folder itself
export interface IFolder extends Document {
    name: string;         // This is your "Category"
    links: ILink[];       // Array of links inside
    createdAt: Date;
    updatedAt: Date;
}

// --- 2. Define the Mongoose Schemas ---

// Subdocument Schema for the Link
const LinkItemSchema = new Schema<ILink>({
    title: { 
        type: String, 
        required: [true, 'Link title is required'] 
    },
    url: { 
        type: String, 
        required: [true, 'URL is required'] 
    },
    image: { 
        type: String, 
        default: '' 
    },
    description: { 
        type: String, 
        default: '' 
    }
}, { timestamps: true }); // Automatically adds createdAt to links

// Main Parent Schema for the Folder
const FolderSchema = new Schema<IFolder>({
    name: { 
        type: String, 
        required: [true, 'Folder name is required'],
        unique: true,
        default: 'Uncategorized', // Prevents duplicate folder names
        trim: true
    },
    // This is where the links live "inside" the folder
    links: [LinkItemSchema] 
}, { timestamps: true });

// --- 3. Export the Model ---

// Prevent "OverwriteModelError" in Next.js hot reloading
const FolderModel = models.Folder || model<IFolder>('Folder', FolderSchema);

export default FolderModel;