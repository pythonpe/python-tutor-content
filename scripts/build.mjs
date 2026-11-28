import { readFile, writeFile, mkdir, realpath, copyFile } from 'node:fs/promises';
import { resolve, sep, dirname, relative } from 'node:path';
import { lessonOccurrences } from './lesson-walkthroughs.js';
import { createHash } from 'node:crypto';
import { validateSvgIcon } from './svgIcon.js';
import { validateDirectIndex, validateTopicFiles, validateExerciseFiles } from './direct-index.mjs';

const index = validateDirectIndex(JSON.parse(await readFile('content/direct-index.json', 'utf8')), {source:true});
await validateTopicFiles(index, 'content');
await validateExerciseFiles(index, 'content');
await mkdir('public/icons', {recursive:true});
for (const item of [...index.learningPaths, ...index.courses.flatMap(course => [course, ...course.topics])]) {
  if (!item.icon) continue;
  const root = await realpath('content');
  const iconPath = await realpath(resolve(root, item.icon));
  if (!iconPath.startsWith(root + sep)) throw new Error('Icon escapes content directory');
  const bytes = await readFile(iconPath);
  validateSvgIcon(bytes.toString('utf8'));
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  const file = item.icon.replace('.svg', `.${sha256}.svg`);
  let existing; try { existing = await readFile(`public/${file}`); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (existing && !existing.equals(bytes)) throw new Error(`Immutable icon changed: ${file}`);
  await writeFile(`public/${file}`, bytes);
  item.icon = {file, sha256};
}
validateDirectIndex(index);
for (const topic of index.courses.flatMap(course => course.topics)) {
  await mkdir(`public/${topic.file.substring(0, topic.file.lastIndexOf('/'))}`, {recursive:true});
  const markdown = await readFile(`content/${topic.file}`, 'utf8');
  await writeFile(`public/${topic.file}`, markdown);
  for (const occurrence of lessonOccurrences(markdown)) {
    const source = resolve('content', dirname(topic.file), occurrence.url);
    const reference = relative(resolve('content'), source);
    const walkthrough = JSON.parse(await readFile(source, 'utf8'));
    for (const file of [reference, ...Object.values(walkthrough.graphics || {})]) {
      await mkdir(dirname(resolve('public', file)), {recursive:true});
      await copyFile(resolve('content', file), resolve('public', file));
    }
  }
}
for (const file of index.courses.flatMap(course => [course.assessmentFile, ...course.topics.map(topic => topic.exercisesFile)]).filter(Boolean)) {
  await mkdir(dirname(`public/${file}`), {recursive:true});
  await writeFile(`public/${file}`, await readFile(`content/${file}`));
}
await writeFile('public/catalog.json', JSON.stringify(index, null, 2) + '\n');
await writeFile('public/.nojekyll', '');
console.log('Built direct topic index.');
