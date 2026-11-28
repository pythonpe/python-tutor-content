import { lessonOccurrences } from './lesson-walkthroughs.js';
import { resolve, dirname, relative } from 'node:path';
import { validateDirectIndex, validateTopicFiles, validateExerciseFiles } from './direct-index.mjs';
import {readLessons} from "./read-lessons.mjs";
import {readWalkthrough} from "./read-walkthrough.mjs";
import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateCatalog,validateCourse,validateSourceCourse,validateSourceLearningPaths,publicationIcons,verifyIconSource} from './content-contract.mjs';
const direct = JSON.parse(await readFile('public/catalog.json','utf8'));
if (direct.schemaVersion === 2) {
 validateDirectIndex(direct);
 await validateTopicFiles(direct, 'content');
 await validateTopicFiles(direct, 'public');
 await validateExerciseFiles(direct, 'content');
 await validateExerciseFiles(direct, 'public');
 for (const file of direct.courses.flatMap(course => [course.assessmentFile, ...course.topics.map(topic => topic.exercisesFile)]).filter(Boolean)) if (!(await readFile(`content/${file}`)).equals(await readFile(`public/${file}`))) throw new Error(`Published exercises differ: ${file}`);
 const source = validateDirectIndex(JSON.parse(await readFile('content/direct-index.json','utf8')), {source:true});
 for (const item of [...source.learningPaths, ...source.courses.flatMap(course => [course, ...course.topics])]) {
  if (!item.icon) continue;
  const bytes = await readFile(`content/${item.icon}`);
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  item.icon = {file:item.icon.replace('.svg', `.${sha256}.svg`), sha256};
 }
 if (JSON.stringify(direct) !== JSON.stringify(source)) throw new Error('Published index differs from source');
 for (const icon of publicationIcons(direct, Object.fromEntries(direct.courses.map(course => [course.id, course]))))
  await verifyIconSource(icon, await readFile(`public/${icon.file}`, 'utf8'));
 for (const topic of direct.courses.flatMap(course => course.topics)) {
  const markdown = await readFile(`content/${topic.file}`);
  if (!markdown.equals(await readFile(`public/${topic.file}`))) throw new Error(`Published topic differs: ${topic.file}`);
  for (const {url} of lessonOccurrences(markdown.toString('utf8'))) {
   const source = resolve('content', dirname(topic.file), url);
   const reference = relative(resolve('content'), source);
   const walkthrough = JSON.parse(await readFile(source, 'utf8'));
   for (const file of [reference, ...Object.values(walkthrough.graphics || {})]) {
    if (!(await readFile(resolve('content', file))).equals(await readFile(resolve('public', file)))) throw new Error(`Published resource differs: ${file}`);
   }
  }
 }
 console.log('Direct index and published Markdown validated.');
 process.exit(0);
}
const sourcePaths=JSON.parse(await readFile('content/learning-paths.json','utf8'));
const sourceCourses=[];
for(const name of (await readdir('content/courses')).filter(name=>name.endsWith('.json')).sort()){
 const course=JSON.parse(await readFile(`content/courses/${name}`,'utf8'));
 validateSourceCourse(course,course.id);
 for (const topic of course.topics) {
  if (topic.lessons !== undefined) await readLessons(process.cwd(), topic.lessons);
  if (topic.walkthrough !== undefined) await readWalkthrough(process.cwd(), topic.walkthrough, topic.example);
 }

 sourceCourses.push(course);
}
validateSourceLearningPaths(sourcePaths,sourceCourses.map(course=>course.id));
const catalog=validateCatalog(JSON.parse(await readFile('public/catalog.json','utf8')));
if(new Set(catalog.courses.map(record=>record.id)).size!==sourceCourses.length ||
   sourceCourses.some(course=>!catalog.courses.some(record=>record.id===course.id)))
 throw new Error('Catalog does not contain every editable course.');
const courses={};
function requirePublishedTypes(course,id){
 for(const topic of course.topics){
  for(const exercise of topic.exercises){
   if(!Object.hasOwn(exercise,'type') || !['code','choice'].includes(exercise.type))
    throw new Error(`Current course ${id} has no explicit exercise type: ${exercise.id}`);
  }
 }
}
for(const record of catalog.courses){
 const bytes=await readFile(`public/${record.file}`);
 if(createHash('sha256').update(bytes).digest('hex')!==record.sha256)throw new Error(`Hash mismatch: ${record.id}`);
 courses[record.id]=validateCourse(JSON.parse(bytes.toString('utf8')),record.id);
 requirePublishedTypes(courses[record.id],record.id);
}
// Previously published files remain immutable and independently valid.
for(const name of await readdir('public/courses')){
 const bytes=await readFile(`public/courses/${name}`);
 const course=JSON.parse(bytes.toString('utf8')); validateCourse(course,course.id);
 const expected=`${course.id}.${createHash('sha256').update(bytes).digest('hex')}.json`;
 if(name!==expected)throw new Error(`Invalid immutable filename: ${name}`);
}
console.log('Complete publication and retained course files validated.');

for(const icon of publicationIcons(catalog,courses))await verifyIconSource(icon,await readFile(`public/${icon.file}`,'utf8'));
for(const name of await readdir('public/icons')){
 const source=await readFile(`public/icons/${name}`,'utf8');
 const sha256=createHash('sha256').update(source).digest('hex');
 await verifyIconSource({file:`icons/${name}`,sha256},source);
 if(!name.endsWith(`.${sha256}.svg`))throw new Error(`Invalid immutable icon filename: ${name}`);
}
console.log('SVG icons and their integrity validated.');
