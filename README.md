# Wedding Page

A beautiful wedding website built with React and Tailwind CSS.

## Features

- Responsive design that works on all devices
- Beautiful wedding-themed color palette
- Modern typography with Google Fonts
- Smooth animations and transitions
- Easy to customize and extend

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- Git and GitHub account

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:3000`

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment to GitHub Pages

### Initial Setup

1. **Create a GitHub repository** for your project
2. **Initialize git** in your project directory:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git push -u origin main
   ```

3. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

### Deploy to GitHub Pages

1. **Deploy your site**:
   ```bash
   npm run deploy
   ```

   This command will:
   - Build your project for production
   - Deploy the `dist` folder to the `gh-pages` branch
   - Make your site available at `https://yourusername.github.io/your-repo-name`

2. **Enable GitHub Pages** in your repository:
   - Go to your repository on GitHub
   - Click on "Settings" tab
   - Scroll down to "Pages" section
   - Under "Source", select "Deploy from a branch"
   - Select "gh-pages" branch and "/ (root)" folder
   - Click "Save"

3. **Your site will be live** at: `https://yourusername.github.io/your-repo-name`

### Updating Your Site

After making changes to your code:

1. **Commit your changes**:
   ```bash
   git add .
   git commit -m "Update wedding page"
   git push origin main
   ```

2. **Deploy the updates**:
   ```bash
   npm run deploy
   ```

Your changes will be live on GitHub Pages within a few minutes!

## Customization

### Colors

The wedding theme uses custom colors defined in `tailwind.config.js`:
- `wedding-gold`: #D4AF37
- `wedding-rose`: #F7E7CE
- `wedding-sage`: #9CAF88
- `wedding-dusty`: #B8A082

### Fonts

The project uses:
- **Playfair Display** for headings (serif)
- **Inter** for body text (sans-serif)

### Content

Edit the content in `src/App.js` to customize:
- Names and dates
- Wedding details
- Story content
- Contact information

## Project Structure

```
src/
├── App.js          # Main React component
├── index.js        # React entry point
└── index.css       # Tailwind CSS imports and custom styles

public/
└── index.html      # HTML template

Configuration files:
├── package.json    # Dependencies and scripts
├── webpack.config.js    # Webpack configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
└── .babelrc        # Babel configuration
```

## Technologies Used

- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Webpack 5** - Module bundler
- **Babel** - JavaScript compiler
- **PostCSS** - CSS processor

## License

MIT License
