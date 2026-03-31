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
  
  const wrapperRegex = new RegExp(`\\.${prefix}-icon-wrapper\\s*\\{[^}]+\\}`, 'g');
  content = content.replace(wrapperRegex, `.${prefix}-icon-wrapper {
    width: 56px;
    height: 56px;
    background-color: rgb(217, 217, 217);
    border-radius: 24px;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 10px;
    padding: 12px;
    box-sizing: border-box;
}`);

  const innerRegex = new RegExp(`\\.${prefix}-icon-inner\\s*\\{[^}]+\\}`, 'g');
  content = content.replace(innerRegex, `.${prefix}-icon-inner {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 32px;
    height: 32px;
}`);

  fs.writeFileSync(path, content);
});
console.log('Updated icon backplates');
