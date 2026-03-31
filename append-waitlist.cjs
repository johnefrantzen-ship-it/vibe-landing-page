const fs = require('fs');
let css = fs.readFileSync('src/components/WaitlistForm/WaitlistForm.css', 'utf8');

const injection = `
@media (max-width: 768px) {
    .waitlist-button {
        padding: 12px 12px;
    }
    
    .waitlist-input-wrapper {
        padding: 6px 6px 6px 16px;
    }
}
`;

if (!css.includes('@media (max-width: 768px)')) {
    fs.appendFileSync('src/components/WaitlistForm/WaitlistForm.css', injection);
    console.log('Appended mobile query to WaitlistForm.css');
}
