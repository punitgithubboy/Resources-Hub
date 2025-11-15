# Resources Hub - Find My Orbit

A React application for downloading educational resources including AI Prompts, Essay Brainstorm templates, and Scholarship Hunter tools.

## Features

- **AI Prompts Form**: Download school counselor AI prompts (PDF)
- **Essay Brainstorm Form**: Download college essay brainstorming PowerPoint template
- **Scholarship Hunter Form**: Access Google Sheets scholarship tracking template
- Form data collection with password protection
- Supabase database integration
- Responsive design with modal forms

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file with Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_key
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- FontAwesome Icons
- Supabase
