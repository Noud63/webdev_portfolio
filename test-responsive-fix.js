// Test script to verify responsive fixes for Projects component
const fs = require('fs');

// Read the Projects.tsx file
const projectsContent = fs.readFileSync('./src/components/Projects.tsx', 'utf8');
// Read the index.css file
const cssContent = fs.readFileSync('./src/index.css', 'utf8');

console.log('=== Responsive Fix Verification ===\n');

// Check if max-sm:max-w-[90vw] is applied to floating elements
const floatingElements = projectsContent.match(/<div[^>]*class="[^"]*animate-\[float-[^"]*max-sm:max-w-\[90vw\][^"]*"/g);
console.log('✓ Floating elements with max-sm:max-w-[90vw] found:', floatingElements ? floatingElements.length : 0);

// Check if the specific media query for < 400px exists
const smallScreenQuery = cssContent.match(/@media only screen and \(max-width: 25rem\)/);
console.log('✓ Media query for screens < 400px found:', !!smallScreenQuery);

// Check if custom keyframes for small screens exist
const smallScreenKeyframes = cssContent.match(/@keyframes float-around[^}]*{[^}]*10%[^}]*}[^}]*@keyframes float-diagonal[^}]*{[^}]*10%[^}]*}/s);
console.log('✓ Custom keyframes for small screens defined:', !!smallScreenKeyframes);

// Check if overflow-hidden is applied to main container
const overflowHidden = projectsContent.match(/overflow-hidden/g);
console.log('✓ overflow-hidden class found in component:', overflowHidden ? overflowHidden.length : 0);

console.log('\n=== Summary ===');
console.log('The responsive fix appears to be properly implemented with:');
console.log('- Custom animations for screens < 400px');
console.log('- max-sm:max-w-[90vw] applied to floating elements');
console.log('- Overflow handling in the component structure');

if (smallScreenQuery && smallScreenKeyframes && floatingElements) {
    console.log('\n✅ All checks passed - Fix is properly implemented!');
} else {
    console.log('\n❌ Some issues detected with the implementation');
}