# Kindle-Style Portfolio

A multi-page, Kindle-inspired portfolio website for **Saraf Nihal Chandra**, styled like a slim clothbound monograph. The portfolio showcases AI/ML and full-stack projects in an elegant, print-ready reading experience.

## Features

- Kindle-inspired paper, sepia, and night themes
- Serif and sans-serif typography options
- Adjustable reading font sizes
- Persistent reader preferences using local storage
- Project pages presented as individual "volumes"
- Responsive layout for desktop and mobile
- Reading progress indicator
- Copy-to-clipboard email and repository links
- Downloadable resume from the reader
- Print/PDF-friendly styling
- Direct correspondence form using Netlify Forms

## Portfolio Sections

- **Author's Note** — Introduction and career focus
- **The Shelf** — Featured project library
- **Subject Index** — Skills and project cross-references
- **Background** — Education, certifications, and events
- **Leave a Note** — Contact information and message form

## Featured Projects

### SmartDocQ

An LLM-powered RAG question-and-answer system for grounded conversations with dense PDF documents.

- **Category:** Generative AI and RAG
- **Timeline:** August 2025 - November 2025
- **Tech:** FAISS, Pinecone, Google Gemini, FastAPI, MongoDB
- [Project page](project-smartdocq.html)
- [GitHub repository](https://github.com/NIHAL0718/SmartDocQ)

### Legal Document Summarization

A document summarization system that converts scanned contracts and legal filings into clear abstractive summaries.

- **Category:** Deep Learning and NLP
- **Timeline:** March 2025 - May 2025
- **Tech:** Tesseract OCR, PyTorch, LED, BART, React, Node.js, FastAPI
- [Project page](project-legal-summarization.html)
- [GitHub repository](https://github.com/NIHAL0718/Legal-document-summarization)

### IPL Prediction

A full-stack IPL match outcome predictor backed by a separate machine learning service.

- **Category:** Full-Stack Machine Learning
- **Timeline:** August 2024 - February 2025
- **Tech:** MERN stack, Python, Logistic Regression
- **Result:** 83% prediction accuracy
- [Project page](project-ipl-prediction.html)
- [GitHub repository](https://github.com/NIHAL0718/IPL-PREDICTION)

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Local Storage
- Netlify Forms
- GitHub Pages / Netlify / Vercel / Cloudflare Pages

## Project Structure

```text
kindle-portfolio/
├── index.html
├── project-smartdocq.html
├── project-legal-summarization.html
├── project-ipl-prediction.html
├── styles.css
├── reader.js
├── NIHAL_CHANDRA.pdf
└── README.md
```

## Run Locally

Open `index.html` directly or start a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`. A local server is recommended for testing the contact form and PDF download behavior.

## Contact Form Setup

The portfolio uses Netlify Forms for message delivery.

1. Deploy the website on Netlify.
2. Open **Forms → portfolio-contact**.
3. Submit the website form once to register it.
4. Under **Forms → Form notifications**, add an email notification for `chandranihal99@gmail.com`.

Messages also remain available in the Netlify dashboard.

## Deployment

The project is dependency-free and can be deployed as a static website on Netlify.

1. Push the repository to GitHub.
2. In Netlify, choose **Add new project → Import an existing project**.
3. Select the GitHub repository.
4. Set the branch to `main`.
5. Leave the base directory, build command, and functions directory blank.
6. Set the publish directory to `.` or leave it blank.

## Resume

Replace `NIHAL_CHANDRA.pdf` with the latest resume to update the downloadable file.

## Author

**Saraf Nihal Chandra**

- Email: [chandranihal99@gmail.com](mailto:chandranihal99@gmail.com)
- GitHub: [NIHAL0718](https://github.com/NIHAL0718)
- LinkedIn: [nihalchandra0718](https://linkedin.com/in/nihalchandra0718)
