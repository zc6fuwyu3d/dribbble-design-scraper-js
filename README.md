# Dribbble Design Scraper - JavaScript Web Scraper

## 🚀 Overview

Scrape Dribbble designs and designers for creative research.


## 🔑 Keywords

- dribbble scraper
- design inspiration
- creative data

## 🔧 Configuration

1. Get your API key from [ScraperAPI](https://scraperapi.enricho.io)
2. Copy `.env.example` to `.env`
3. Add your `SCRAPERAPI_KEY` to the `.env` file

## ✨ Features

- Extract design data from dribbble
- Automated proxy rotation and CAPTCHA handling
- Export data to JSON/CSV formats
- Configurable rate limiting and retry logic
- Promise-based async/await

## 🛠️ Tech Stack

- Node.js
- ScraperAPI for proxy management
- axios, cheerio
- dotenv

## 📦 Installation

```bash
# Clone the repository
git clone
cd dribbble-design-scraper-javascript

# Install dependencies
npm install
```

### Advanced Configuration

```javascript

const scraper = new Scraper({
    timeout: 30000,
    retries: 3,
    country: 'US',
    render: true,
    premium: false
});

```

## 🤝 Contributing

Contributions are welcome! Please read the contributing guidelines before submitting a PR.

## 📄 License

MIT License - see the [LICENSE](LICENSE) file for details

## 🔗 Resources

- [ScraperAPI Documentation](https://scraperapi.enricho.io)
- [dribbble Website](https://dribbble.com)

## ⭐ Support

If this project helps you, please consider giving it a star!

---
Built with ❤️ using [ScraperAPI](https://scraperapi.enricho.io)