const fs = require('fs');

const files = [
  'src/components/DataAccess/DataAccess.tsx',
  'src/components/JoinMailList/JoinMailList.tsx',
  'src/components/SaveAndCompare/SaveAndCompare.tsx',
  'src/components/SearchBrand/SearchBrand.tsx',
  'src/components/VibeSection/VibeSection.tsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');

  // Replace everything from the Right Side comment up to the closing divs before export.
  const regex = /\{\/\* Right Side: Visual Asset Composition \*\/\}[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*\);\s*\};\s*export default/g;

  content = content.replace(
    regex,
    `{/* Right Side: Visual Asset Composition */}
                <div className="visual-placeholder-container" style={{ width: '500px', height: '550px', position: 'relative' }}>
                    <div className="visual-placeholder">
                        <span className="placeholder-text">500 x 550 Visual Placeholder</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default`
  );
  fs.writeFileSync(file, content);
});
console.log('Successfully replaced visual assets');
