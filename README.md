# nocomo - Landing Page

A modern landing page for nocomo, a home decor products brand.

## Features

- Responsive design
- Modular component architecture
- Dynamic product loading
- Image optimization (WebP format)

## Getting Started

### Prerequisites

- A modern web browser
- A local web server (e.g., Python's http.server, Live Server, etc.)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/gustavop-dev/landing-basic-example.git
cd landing-basic-example
```

2. Start a local web server:

Using Python 3:
```bash
python -m http.server 8000
```

Or using Python 2:
```bash
python -m SimpleHTTPServer 8000
```

Or using Node.js (http-server):
```bash
npx http-server -p 8000
```

3. Open your browser and navigate to:
```
http://localhost:8000
```

## Project Structure

```
├── assets/
│   ├── carousel/      # Category images
│   ├── hero/          # Hero section images
│   ├── logo/          # Brand logo
│   └── products/      # Product images
├── components/
│   ├── navbar.html    # Navigation bar
│   └── footer.html    # Footer
├── sections/
│   ├── hero/          # Hero section
│   ├── carousel/      # Categories section
│   └── products/      # Products section
├── css/
│   └── styles.css     # Main stylesheet
├── js/
│   └── main.js        # Main JavaScript file
└── index.html         # Main HTML file
```

## Image Optimization

The project includes an optimization script for converting images to WebP format:

```bash
chmod +x optimize-images.sh
./optimize-images.sh
```

This requires `cwebp` to be installed on your system.

## License

This project is licensed under the MIT License.
