import generateChecklist from './generateChecklist';

async function build() {
  console.log('🏗️ Building Age Milestone Checklist...');
  await generateChecklist();
  console.log('✅ Build completed successfully!');
}

build().catch(error => {
  console.error('❌ Build failed:', error);
  process.exit(1);
});