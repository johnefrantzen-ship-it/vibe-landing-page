const fs = require('fs');

const features = [
    { path: 'src/components/SearchBrand/SearchBrand.css', prefix: 'search-brand' },
    { path: 'src/components/SaveAndCompare/SaveAndCompare.css', prefix: 'save-compare' },
    { path: 'src/components/VibeSection/VibeSection.css', prefix: 'vibe-section' },
    { path: 'src/components/DataAccess/DataAccess.css', prefix: 'data-access' },
    { path: 'src/components/JoinMailList/JoinMailList.css', prefix: 'join-list' }
];

features.forEach(feat => {
    let css = fs.readFileSync(feat.path, 'utf8');

    // We want to insert the gap overrides into the @media (max-width: 768px) block.
    // The simplest way without AST is to find the @media (max-width: 768px) { and inject the rules.

    const injection = `
    .${feat.prefix}-content {
        gap: 16px;
    }
    .${feat.prefix}-text-group {
        gap: 4px;
    }
    `;

    // We find `@media (max-width: 768px) {` and inject right after
    const queryPattern = /@media \s*\(max-width:\s*768px\)\s*\{/;

    if (queryPattern.test(css) && !css.includes(`.${feat.prefix}-content {\n        gap: 16px;`)) {
        css = css.replace(queryPattern, match => match + injection);
        fs.writeFileSync(feat.path, css);
        console.log(`Updated mobile gaps for ${feat.prefix}`);
    } else {
        console.log(`Skipped or not found anchor for ${feat.prefix}`);
    }
});
