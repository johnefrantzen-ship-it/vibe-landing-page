const fs = require('fs');
const path = require('path');

const features = [
    { tsx: 'src/components/SearchBrand/SearchBrand.tsx', css: 'src/components/SearchBrand/SearchBrand.css' },
    { tsx: 'src/components/SaveAndCompare/SaveAndCompare.tsx', css: 'src/components/SaveAndCompare/SaveAndCompare.css' },
    { tsx: 'src/components/VibeSection/VibeSection.tsx', css: 'src/components/VibeSection/VibeSection.css' },
    { tsx: 'src/components/DataAccess/DataAccess.tsx', css: 'src/components/DataAccess/DataAccess.css' },
    { tsx: 'src/components/JoinMailList/JoinMailList.tsx', css: 'src/components/JoinMailList/JoinMailList.css' }
];

features.forEach(({ tsx, css }) => {
    // Update React inline styles
    let tsxContent = fs.readFileSync(tsx, 'utf8');
    tsxContent = tsxContent.replace(/style=\{\{\s*width:\s*32,\s*height:\s*32\s*\}\}/g, "style={{ width: 24, height: 24 }}");
    fs.writeFileSync(tsx, tsxContent);

    // Update CSS internal wrapper bounds
    let cssContent = fs.readFileSync(css, 'utf8');
    cssContent = cssContent.replace(/width:\s*32px;\s*height:\s*32px;/g, "width: 24px;\n    height: 24px;");
    fs.writeFileSync(css, cssContent);
});

console.log('Updated sizes to 24px');
