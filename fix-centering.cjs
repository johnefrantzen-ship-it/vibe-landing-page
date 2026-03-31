const fs = require('fs');

const features = [
    { path: 'src/components/SaveAndCompare/SaveAndCompare.css', prefix: 'save-compare' },
    { path: 'src/components/VibeSection/VibeSection.css', prefix: 'vibe-section' },
    { path: 'src/components/DataAccess/DataAccess.css', prefix: 'data-access' },
    { path: 'src/components/JoinMailList/JoinMailList.css', prefix: 'join-list' }
];

features.forEach(feat => {
    let css = fs.readFileSync(feat.path, 'utf8');

    // Use text-group's center alignment as our anchor point to inject content centering.
    const pattern = new RegExp(`\\.${feat.prefix}-text-group\\s*\\{[\\s]*align-items:\\s*center;[\\s]*\\}`);
    const replacement = `.${feat.prefix}-content {
        align-items: center;
    }

    .${feat.prefix}-text-group {
        align-items: center;
    }`;

    if (pattern.test(css)) {
        css = css.replace(pattern, replacement);
        fs.writeFileSync(feat.path, css);
        console.log(`Updated ${feat.prefix}`);
    } else {
        console.log(`Failed to find anchor in ${feat.prefix}`);
    }
});
