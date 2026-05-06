/**
 * Quick test — run header audit against a target URL.
 * Usage: node test-header-audit.js [url]
 */
const { auditHeaders } = require('./src/utils/header-audit');

const target = process.argv[2] || 'https://example.com';

console.log(`\n🔍 Auditing: ${target}\n`);

auditHeaders(target)
  .then((result) => {
    console.log(`Status Code: ${result.statusCode}`);
    console.log(`Findings: ${result.findings.length}\n`);
    console.log('─'.repeat(60));

    if (result.findings.length === 0) {
      console.log('✅ No issues found!');
    } else {
      for (const f of result.findings) {
        const icon =
          f.severity === 'critical' ? '🔴' :
          f.severity === 'high' ? '🟠' :
          f.severity === 'medium' ? '🟡' :
          f.severity === 'low' ? '🔵' : '⚪';

        console.log(`\n${icon} [${f.severity.toUpperCase()}] ${f.name}`);
        console.log(`  Description: ${f.description}`);
        console.log(`  Remediation: ${f.remediation}`);
      }
    }

    console.log('\n' + '─'.repeat(60));
    console.log('Done.\n');
  })
  .catch((err) => {
    console.error(`❌ Error: ${err.message}`);
  });
