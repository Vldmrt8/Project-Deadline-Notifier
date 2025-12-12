# Project Deadline Notifier

A web-based project deadline tracking application that helps you manage and monitor deadlines across different subjects/categories.

## Features

- 📁 **Subject Organization**: Organize projects by subjects (Science, Mathematics, English, etc.)
- 📅 **Deadline Tracking**: Visual indicators showing days remaining until deadlines
- 🔍 **Search Functionality**: Quickly find projects by name or description
- 📊 **Statistics Dashboard**: See urgent and overdue projects at a glance
- 📥📤 **CSV Import/Export**: Backup and restore your projects
- 🔔 **Toast Notifications**: Get feedback on all actions (add, update, delete)
- 💾 **Local Storage**: All data persists in your browser

## Setup Instructions

### Prerequisites

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager

### Installation Steps

1. **Clone or download the project** to your local machine

2. **Open the project folder in VS Code**
   ```bash
   cd project-deadline-notifier
   code .
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```
   
   Or if you use yarn:
   ```bash
   yarn install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   
   Or with yarn:
   ```bash
   yarn dev
   ```

5. **Open your browser** and navigate to:
   ```
   http://localhost:5173
   ```

## VS Code Extensions (Recommended)

To enhance your development experience, install these VS Code extensions:

1. **ES7+ React/Redux/React-Native snippets** - Provides React code snippets
2. **Tailwind CSS IntelliSense** - Intelligent Tailwind CSS class suggestions
3. **TypeScript Vue Plugin (Volar)** - Better TypeScript support
4. **ESLint** - Code linting and formatting
5. **Prettier - Code formatter** - Automatic code formatting

## Project Structure

```
├── App.tsx                    # Main application component
├── components/
│   ├── ProjectCard.tsx       # Project card display component
│   ├── ProjectDialog.tsx     # Add/Edit project dialog
│   ├── ProjectDetailDialog.tsx # View full project details
│   ├── CategoryDialog.tsx    # Add/Edit subject dialog
│   ├── CategoryManager.tsx   # Manage all subjects
│   └── ui/                   # Reusable UI components (shadcn/ui)
├── styles/
│   └── globals.css          # Tailwind CSS configuration
├── package.json             # Project dependencies
└── vite.config.ts          # Vite configuration

```

## Usage

### Adding a Subject
1. Click "Add Subject" button
2. Enter the subject name (e.g., "Biology", "Physics")
3. Click "Add Subject"

### Adding a Project
1. Select a subject tab
2. Click "Add Project"
3. Fill in project name, description, and deadline
4. Click "Add Project"

### Viewing Project Details
- Click anywhere on a project card to view full details

### Managing Projects
- **Edit**: Click the edit icon on a project card
- **Delete**: Click the trash icon on a project card

### Import/Export
- **Export**: Click "Export" to download projects from current subject as CSV
- **Import**: Click "Import" to upload a CSV file with projects

CSV Format: `title, deadline, description`

## Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist/` folder, which you can deploy to any static hosting service.

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling
- **Radix UI** - Accessible UI components
- **Lucide React** - Icons
- **Sonner** - Toast notifications

## License

MIT License - Feel free to use this project for personal or commercial purposes.
