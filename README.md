# AES-128-GCM × DCT Image Watermarking

A browser-based React application for hiding encrypted text messages inside PNG, JPEG, or WebP images using discrete cosine transform (DCT) coefficient modulation.

The application uses AES-128-GCM through the Web Crypto API to encrypt messages before embedding them.

## Features

- Hide encrypted text inside images
- Encrypt messages with AES-128-GCM
- Recover encrypted messages from watermarked images
- Download the generated watermarked image as PNG
- Preview the original, watermarked, and extraction images
- Process images entirely in the browser
- Display operation timing and status notifications
- Responsive interface built with React and Tailwind CSS

## How It Works

1. The user provides a password and text message.
2. The message is encrypted using AES-128-GCM and the Web Crypto API.
3. The encrypted bytes are embedded into selected DCT coefficients.
4. The image is exported as a PNG.
5. The encrypted payload can later be extracted from the image.
6. The payload is decrypted using the same password.

## Privacy and Security

- Encryption and watermark processing happen locally in the browser.
- Selected images and messages are not explicitly uploaded to an application server.
- The password is used for both encryption and decryption.
- An incorrect password or corrupted payload prevents successful recovery.
- AES-GCM authenticates the encrypted payload and detects invalid passwords or altered encrypted data.

Use a unique, sufficiently strong password. This project is a demonstration of browser-based encryption and watermarking, not a professional digital rights management system.

## Limitations

Embedded data may be lost or altered by:

- Screenshotting
- Resizing or cropping
- JPEG recompression
- Filtering or visual editing
- Significant image transformations
- Other lossy processing

Browser and canvas support may also affect supported input formats. Embedding capacity is limited by image dimensions and available DCT blocks.

A successful extraction does not prove that an image or payload is authentic.

## Requirements

- Node.js 18 or newer
- npm
- A modern browser with Web Crypto API support

## Getting Started

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite.

### Create a production build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the application for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format project files with Prettier |
| `npm run format:check` | Check formatting with Prettier |

## Usage

### Embed a message

1. Enter a password.
2. Select a PNG, JPEG, or WebP image.
3. Enter the text to hide.
4. Select **Embed**.
5. Download the generated PNG.

### Extract a message

1. Enter the password used during embedding.
2. Select the watermarked image or load another extraction source.
3. Select **Extract**.
4. Review the recovered message or failure status.

Extraction may fail if the password is incorrect, the image was modified, or no valid watermark is present.

## Technology

- React
- React Router
- Vite
- Tailwind CSS
- Web Crypto API
- Canvas image processing
- Discrete Cosine Transform
- React Hot Toast
- ESLint
- Prettier

## Project Structure

```text
src/
├── components/   # Reusable UI and image-processing components
├── hooks/        # React hooks for inputs and object URLs
├── pages/        # Application pages
├── styles/       # Application styles
├── utils/        # DCT, encryption, and watermark utilities
├── App.jsx       # Main application and routing
└── index.jsx     # React entry point
```
