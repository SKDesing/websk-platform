#!/usr/bin/env node

/**
 * WEBSK Emergency Ticket System
 * Usage: npm run ticket -- --priority=high --type=ui-bug --description="Issue description"
 */

const fs = require('fs');
const path = require('path');

// Parse command line arguments
const args = process.argv.slice(2);
const options = {};

args.forEach(arg => {
  if (arg.startsWith('--')) {
    const [key, value] = arg.substring(2).split('=');
    options[key] = value || true;
  }
});

// Validate required options
const { priority = 'medium', type = 'general', description = 'No description provided' } = options;

// Generate ticket ID
const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const ticketId = `WEBSK-${type.toUpperCase()}-${timestamp}`;

// Create ticket content
const ticketContent = {
  id: ticketId,
  timestamp: new Date().toISOString(),
  priority: priority,
  type: type,
  description: description,
  status: 'open',
  assignee: null,
  reporter: process.env.USER || 'unknown',
  labels: [type, priority],
  environment: {
    node: process.version,
    platform: process.platform,
    cwd: process.cwd()
  }
};

// Ensure tickets directory exists
const ticketsDir = path.join(process.cwd(), '.tickets');
if (!fs.existsSync(ticketsDir)) {
  fs.mkdirSync(ticketsDir, { recursive: true });
}

// Write ticket file
const ticketFile = path.join(ticketsDir, `${ticketId}.json`);
fs.writeFileSync(ticketFile, JSON.stringify(ticketContent, null, 2));

// Console output
console.log(`\n🎫 TICKET CREATED: ${ticketId}`);
console.log(`📁 Location: ${ticketFile}`);
console.log(`⚡ Priority: ${priority.toUpperCase()}`);
console.log(`🏷️  Type: ${type}`);
console.log(`📝 Description: ${description}`);

if (priority === 'high' || priority === 'critical') {
  console.log(`\n🚨 HIGH PRIORITY TICKET - IMMEDIATE ACTION REQUIRED`);
  console.log(`📞 Contact: ui-emergency@skdesign.io`);
  console.log(`💬 Slack: #urgent-ui-support`);
}

console.log(`\n✅ Ticket saved successfully\n`);

// Auto-open in default editor if available
if (process.env.EDITOR) {
  const { spawn } = require('child_process');
  spawn(process.env.EDITOR, [ticketFile], { stdio: 'inherit' });
}