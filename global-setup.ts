import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

export default async function globalSetup() {
  const resultsDir = path.resolve('allure-results');
  await mkdir(resultsDir, { recursive: true });

  const executor = {
    name: 'Local Playwright',
    type: 'local',
    buildOrder: Date.now(),
    buildName: 'Local test run',
    reportName: 'Allure Playwright Report'
  };

  const categories = [
    {
      name: 'Assertion failures',
      matchedStatuses: ['failed'],
      messageRegex: '.*expect.*',
      traceRegex: '.*AssertionError.*'
    },
    {
      name: 'Timeouts',
      matchedStatuses: ['failed'],
      messageRegex: '.*Timeout.*',
      traceRegex: '.*Timeout.*'
    },
    {
      name: 'Other failures',
      matchedStatuses: ['failed']
    }
  ];

  await writeFile(
    path.join(resultsDir, 'executor.json'),
    JSON.stringify(executor, null, 2)
  );

  await writeFile(
    path.join(resultsDir, 'categories.json'),
    JSON.stringify(categories, null, 2)
  );
}