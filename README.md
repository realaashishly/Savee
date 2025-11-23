# Savee

Savee is a modern, folder-based link management application designed to help you organize and visualize your digital resources. Create folders, add links with automatic metadata fetching, and keep your digital life organized.

## Features

-   **Folder Organization**: Create, rename, and delete folders to categorize your links.
-   **Visual Link Cards**: Links are displayed as cards with cover images, titles, and descriptions.
-   **Automatic Metadata**: Automatically fetches Open Graph (OG) data (title, description, image) from URLs.
-   **YouTube Integration**: Automatically detects YouTube links and fetches high-quality thumbnails.
-   **Modern UI**: A sleek, dark-mode interface built with Next.js and Tailwind CSS.
-   **Responsive Design**: Works seamlessly on desktop and mobile devices.

## Tech Stack

-   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Database**: MongoDB (via Mongoose)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Metadata Fetching**: Cheerio

## Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   MongoDB instance (local or Atlas)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/realaashishly/Savee.git
    cd Savee
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    bun install
    ```

3.  **Environment Setup**:
    Create a `.env` file in the root directory and add your MongoDB connection string:
    ```env
    MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/savee?retryWrites=true&w=majority
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage

1.  **Create a Folder**: Click "NEW FOLDER" on the home page to start organizing.
2.  **Add Links**: Open a folder and click "NEW LINK". Paste a URL, and Savee will handle the rest.
3.  **Manage**: Edit or delete folders and links as your needs change.

## License

This project is open source and available under the [MIT License](LICENSE).
