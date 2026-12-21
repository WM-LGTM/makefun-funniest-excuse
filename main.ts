import { mkdirSync, writeFileSync } from 'node:fs';
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', 'I set three alarms, and somehow they attended the meeting without me.\n');

