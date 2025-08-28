console.log("=== VBRAE INTERNAL SCRIPTS ===");
const scripts = document.querySelectorAll('script[src*="vbrae.com"]');
scripts.forEach(script => {
  console.log(script.src);
});

if (scripts.length === 0) {
  console.log("No internal scripts found. Listing all scripts:");
  const allScripts = document.querySelectorAll('script[src]');
  allScripts.forEach(script => console.log(script.src));
}
console.log("=== SCAN COMPLETE ===");
