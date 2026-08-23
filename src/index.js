// Main entry point
const Scraper = require('./scraper');

async function main() {
    const scraper = new Scraper();
    try {
        const data = await scraper.fetch('https://dribbble.com');
        console.log(data);
    } catch (error) {
        console.error('Error:', error.message);
    }
}

main();