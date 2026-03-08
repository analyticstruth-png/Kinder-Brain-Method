// Test if logo loads correctly
console.log('🖼️ Testing logo...');

const testLogo = new Image();
testLogo.onload = function() {
    console.log('✅ Logo loads successfully');
    console.log('📐 Natural dimensions:', this.naturalWidth + 'x' + this.naturalHeight);
};
testLogo.onerror = function() {
    console.log('❌ Logo failed to load');
};
testLogo.src = '/Logo1.png';
