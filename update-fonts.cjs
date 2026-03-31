const fs = require('fs');

const files = [
    { path: 'src/components/SearchBrand/SearchBrand.css', prefix: 'search-brand' },
    { path: 'src/components/SaveAndCompare/SaveAndCompare.css', prefix: 'save-compare' },
    { path: 'src/components/VibeSection/VibeSection.css', prefix: 'vibe-section' },
    { path: 'src/components/DataAccess/DataAccess.css', prefix: 'data-access' },
    { path: 'src/components/JoinMailList/JoinMailList.css', prefix: 'join-list' }
];

files.forEach(({ path, prefix }) => {
    let content = fs.readFileSync(path, 'utf8');

    // Replace the title style blocks securely using unindented regex match
    const titleRegex = new RegExp(`^\\.${prefix}-title\\s*\\{[\\s\\S]*?\\}`, 'gm');
    content = content.replace(titleRegex, `.${prefix}-title {
    align-self: stretch;
    margin: 0;
    color: rgb(30, 30, 30);
    font-size: 32px;
    font-family: 'Roboto Flex', sans-serif;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.8px;
    word-wrap: break-word;
}`);

    const subRegex = new RegExp(`^\\.${prefix}-subtitle\\s*\\{[\\s\\S]*?\\}`, 'gm');
    content = content.replace(subRegex, `.${prefix}-subtitle {
    align-self: stretch;
    margin: 0;
    color: rgb(48, 48, 48);
    font-size: 16px;
    font-family: 'Roboto Flex', sans-serif;
    font-weight: 500;
    letter-spacing: -0.8px;
    word-wrap: break-word;
}`);

    fs.writeFileSync(path, content);
});

console.log('Font styles applied successfully.');
