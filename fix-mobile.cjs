const fs = require('fs');

// 1. Update index.css with the new responsive container class
let indexCss = fs.readFileSync('src/index.css', 'utf8');
if (!indexCss.includes('.feature-visual-container')) {
    indexCss += `\n
/* Fluid Responsive Container */
.feature-visual-container {
    position: relative;
    width: 100%;
    max-width: 500px;
    aspect-ratio: 500 / 550;
    flex-shrink: 0;
    margin: 0 auto; /* Center on mobile blocks */
}
`;
    fs.writeFileSync('src/index.css', indexCss);
}

const features = [
    { tsx: 'src/components/SearchBrand/SearchBrand.tsx', css: 'src/components/SearchBrand/SearchBrand.css', prefix: 'search-brand' },
    { tsx: 'src/components/SaveAndCompare/SaveAndCompare.tsx', css: 'src/components/SaveAndCompare/SaveAndCompare.css', prefix: 'save-compare' },
    { tsx: 'src/components/VibeSection/VibeSection.tsx', css: 'src/components/VibeSection/VibeSection.css', prefix: 'vibe-section' },
    { tsx: 'src/components/DataAccess/DataAccess.tsx', css: 'src/components/DataAccess/DataAccess.css', prefix: 'data-access' },
    { tsx: 'src/components/JoinMailList/JoinMailList.tsx', css: 'src/components/JoinMailList/JoinMailList.css', prefix: 'join-list' }
];

features.forEach(feat => {
    // 2. React Replacements
    let tsxCode = fs.readFileSync(feat.tsx, 'utf8');
    tsxCode = tsxCode.replace(
        /<div className="visual-placeholder-container" style=\{\{ width: '500px', height: '550px', position: 'relative' \}\}>/g,
        '<div className="feature-visual-container">'
    );
    fs.writeFileSync(feat.tsx, tsxCode);

    // 3. CSS Cleanup (Scrubbing legacy dead .xxxx-visual styles from mobile queries)
    let cssCode = fs.readFileSync(feat.css, 'utf8');
    const legacyVisualRegex = new RegExp(`\\.${feat.prefix}-visual\\s*\\{[\\s\\S]*?\\}`, 'g');
    cssCode = cssCode.replace(legacyVisualRegex, '');
    fs.writeFileSync(feat.css, cssCode);
});

console.log('Mobile layout refactored successfully.');
