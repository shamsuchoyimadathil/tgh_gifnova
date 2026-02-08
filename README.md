# GIFNOVA - TGH Assessment

**Project Link**: [https://tgh-gif-explorer.vercel.app/](https://tgh-gif-explorer.vercel.app/)

I created **GifNova**, a GIF explorer application built with the **GIPHY Public API**. This project demonstrates a production-grade implementation of a GIF search and discovery platform.

## Key Features Implemented

I have implemented all the core requirements along with several enhancements to ensure a high-quality user experience:

-   **Grid Layout**: Displays trending and searched GIFs in a responsive masonry-style grid.
-   **Search Functionality**: Includes a robust search input with **debounced autocomplete**.
-   **Detailed View**: Interactive modal for viewing full-size GIFs.
-   **Enhancements**:
    -   **Infinite Scroll**: Seamlessly loads more content as the user scrolls.
    -   **Error Handling**: Comprehensive UI states for loading, errors, and empty results.
    -   **Metadata**: Dynamic SEO management (titles, descriptions, favicon).

## Project Structure & Architecture

I structured this project with a modular, scalable architecture. While this might exceed the complexity required for a simple API consumer, I chose this organization to demonstrate how I structure larger, frequently changing applications.

This architectural pattern isolates features (like `home` vs `search`) while centralizing shared resources, making the codebase maintainable and easy to extend.

### Folder Structure Overview

```
src/
├── app/                 # Next.js App Router
├── components/          # Reusable UI & Shared Logic
│   ├── shared/          # Abstracted Components (Modal, InfiniteScroll, DataState)
│   └── ui/              # Shadcn UI Primitives
├── features/            # Feature Modules
│   ├── home/            # Home Feature (Main View, Logic)
│   └── search/          # Search Feature (Results, Autocomplete)
├── hooks/               # Custom Hooks (useDebounce)
└── services/            # API & Data Fetching (useFetchPagination)
```

## Tech Stack Decisions & Rationale

I utilized a robust modern stack including:
-   **TanStack Query (React Query)**
-   **Shadcn UI**
-   **Axios**
-   **Tailwind CSS**

**Why?**
For a small project, simpler tools (like native `fetch` or plain CSS) might suffice. However, I chose these libraries to align with **Enterprise-Grade Development Practices**.
-   **TanStack Query**: Handles caching, background refetching, and infinite scrolling efficiently, which is critical for data-heavy applications.
-   **Shadcn UI**: Provides accessible, consistent components that speed up development while remaining fully customizable.

## Focus on Reusability

A major focus of this implementation was creating **Reusable Components**. Almost every UI element—including Modals, Grids, Infinite Scroll wrappers, and Empty States—is abstracted into a shared component. This reduces redundancy and makes future feature additions significantly faster.

> **Note on API Limits**
> The GIPHY Public Beta API Key has a strict rate limit of **100 requests per hour**. If images fail to load or search stops working, you may have hit this limit. Please try again after an hour.

## Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/shamsuchoyimadathil/tgh_gif_explorer.git
    cd tgh_gif_explorer
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    pnpm install
    ```

3.  **Environment Setup:**
    Create a `.env.local` file in the root directory and add your Giphy API Key:
    ```env
    NEXT_PUBLIC_GIPHY_API_KEY=your_giphy_api_key_here
    NEXT_PUBLIC_APP_NAME=GifNova
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
