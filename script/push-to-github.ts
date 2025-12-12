import { Octokit } from '@octokit/rest';
import * as fs from 'fs';
import * as path from 'path';

async function getAccessToken() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;
  const connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    { headers: { 'Accept': 'application/json', 'X_REPLIT_TOKEN': xReplitToken! } }
  ).then(res => res.json()).then((data: any) => data.items?.[0]);
  return connectionSettings?.settings?.access_token;
}

function getFilesRecursively(dir: string, baseDir: string = dir): Array<{path: string, content: string}> {
  const files: Array<{path: string, content: string}> = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  
  const skipDirs = ['node_modules', '.git', 'dist', 'attached_assets', '.replit', 'replit.nix', '.config', '.upm', '.cache', '.local'];
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relativePath = path.relative(baseDir, fullPath);
    
    if (skipDirs.includes(entry.name) || entry.name.startsWith('.')) continue;
    
    if (entry.isDirectory()) {
      files.push(...getFilesRecursively(fullPath, baseDir));
    } else {
      try {
        const content = fs.readFileSync(fullPath);
        if (content.length < 500000) {
          files.push({ path: relativePath, content: content.toString('base64') });
        }
      } catch (e) {}
    }
  }
  return files;
}

async function main() {
  const token = await getAccessToken();
  const octokit = new Octokit({ auth: token });
  const owner = 'Akash-2176';
  const repo = 'ezuraarc-landing';
  
  console.log('Initializing repository...');
  
  // Create README to initialize repo
  const readmeContent = `# EzuraArc Landing Page

Where Dreams are Crafted to Reality.

## About

A professional startup landing page for EzuraArc showcasing website development, mobile apps, portfolios, and digital solutions.

## Tech Stack

- React + TypeScript
- Express.js
- Tailwind CSS
- Framer Motion
- NodeMailer

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

## Contact

- Email: akashthewarrior2176@gmail.com
- Phone: +91 7305594291
`;

  try {
    await octokit.repos.createOrUpdateFileContents({
      owner, repo,
      path: 'README.md',
      message: 'Initial commit: Add README',
      content: Buffer.from(readmeContent).toString('base64'),
    });
    console.log('README created!');
  } catch (e: any) {
    console.log('README may already exist, continuing...');
  }
  
  // Wait a moment for GitHub to process
  await new Promise(r => setTimeout(r, 2000));
  
  // Get the commit SHA
  const { data: ref } = await octokit.git.getRef({ owner, repo, ref: 'heads/main' });
  const latestCommitSha = ref.object.sha;
  console.log('Latest commit:', latestCommitSha);
  
  // Get base tree
  const { data: commit } = await octokit.git.getCommit({ owner, repo, commit_sha: latestCommitSha });
  const baseTreeSha = commit.tree.sha;
  
  // Get all files
  const files = getFilesRecursively('/home/runner/workspace');
  console.log('Uploading', files.length, 'files...');
  
  // Create blobs
  const tree: Array<{path: string, mode: string, type: string, sha: string}> = [];
  for (const file of files) {
    try {
      const { data: blob } = await octokit.git.createBlob({
        owner, repo,
        content: file.content,
        encoding: 'base64'
      });
      tree.push({ path: file.path, mode: '100644', type: 'blob', sha: blob.sha });
      process.stdout.write('.');
    } catch (e) {
      console.log('Failed:', file.path);
    }
  }
  console.log('\nCreated', tree.length, 'blobs');
  
  // Create tree
  const { data: newTree } = await octokit.git.createTree({ 
    owner, repo, 
    tree: tree as any, 
    base_tree: baseTreeSha 
  });
  console.log('Tree created:', newTree.sha);
  
  // Create commit
  const { data: newCommit } = await octokit.git.createCommit({
    owner, repo,
    message: 'Add EzuraArc landing page source code',
    tree: newTree.sha,
    parents: [latestCommitSha]
  });
  console.log('Commit created:', newCommit.sha);
  
  // Update ref
  await octokit.git.updateRef({ owner, repo, ref: 'heads/main', sha: newCommit.sha });
  
  console.log('\nSuccessfully pushed to GitHub!');
  console.log('Repository: https://github.com/' + owner + '/' + repo);
}

main().catch(e => console.error('Error:', e.message));
