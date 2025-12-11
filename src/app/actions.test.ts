
'use server';

import { generateAgentSystem } from './actions';

async function testGenerateAgentSystem() {
  console.log('--- Running test: generateAgentSystem ---');
  try {
    const jobRole = 'Software Engineer';
    console.log(`Generating agent system for job role: "${jobRole}"`);
    
    const result = await generateAgentSystem(jobRole);
    
    console.log('--- Test Passed: Successfully generated agent system ---');
    console.log('Role:', result.role.name);
    console.log('Summary:', result.role.summary);
    console.log('Primitives:', result.primitives.length);
    console.log('Composites:', result.composites.length);
    
    if (result.primitives.length === 0 || result.composites.length === 0) {
        console.error('--- Test Warning: The generated system has no primitives or composites. The model may have returned an empty result.');
    }

  } catch (error) {
    console.error('--- Test Failed: An error occurred while generating the agent system ---');
    console.error(error);
    process.exit(1);
  }
}

testGenerateAgentSystem();
