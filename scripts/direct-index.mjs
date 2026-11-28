import { readLessons } from './read-lessons.mjs';
import { readFile, realpath } from 'node:fs/promises';
import { resolve, sep, dirname, basename } from 'node:path';
import { validateCourse } from './content-contract.mjs';
const check = (condition, message) => { if (!condition) throw new Error(message); };
const text = value => typeof value === 'string' && value.trim().length > 0;
const slug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const list = value => Array.isArray(value) && value.length > 0;
const unique = values => new Set(values).size === values.length;
function icon(value, source) {
  if (value === undefined) return;
  if (source) { check(typeof value === 'string' && /^icons\/[a-z0-9]+(?:-[a-z0-9]+)*\.svg$/.test(value), 'Invalid source icon'); return; }
  check(value && typeof value.file === 'string' && /^icons\/[a-z0-9.-]+\.svg$/.test(value.file) && /^[a-f0-9]{64}$/.test(value.sha256), 'Invalid published icon');
}
const validFile = (file, ext) => typeof file === 'string' && !/[:\\%?#]/.test(file) && !file.startsWith('/') && file.split('/').every(p => p && p !== '.' && p !== '..') && file.endsWith(ext);
export function validateDirectIndex(index, {source = false} = {}) {
  check(index && index.schemaVersion === 2 && text(index.revision) && list(index.courses) && list(index.learningPaths), 'Invalid direct index');
  check(unique(index.courses.map(c => c.id)) && unique(index.learningPaths.map(p => p.id)), 'Duplicate IDs');
  const included = new Set();
  for (const course of index.courses) {
    icon(course.icon, source);
    if (course.assessmentFile !== undefined) check(validFile(course.assessmentFile, '.json'), 'Invalid assessment file');
    check(slug(course.id) && text(course.title) && text(course.description) && list(course.topics), 'Invalid course');
    check(unique(course.topics.map(t => t.id)), 'Duplicate topics');
    for (const topic of course.topics) {
      icon(topic.icon, source);
      if (topic.exercisesFile !== undefined) check(validFile(topic.exercisesFile, '.json'), 'Invalid exercises file');
      check(topic.duration === undefined || text(topic.duration), 'Invalid topic metadata');
      check(slug(topic.id) && text(topic.title) && text(topic.summary), 'Invalid topic');
      check(typeof topic.file === 'string' && !/[:\\%?#]/.test(topic.file) && !topic.file.startsWith('/') && topic.file.split('/').every(p => p && p !== '.' && p !== '..') && topic.file.endsWith('.md'), 'Invalid topic file');
    }
  }
  for (const path of index.learningPaths) {
    icon(path.icon, source);
    check(slug(path.id) && text(path.title) && text(path.description) && list(path.courseIds) && unique(path.courseIds), 'Invalid path');
    for (const id of path.courseIds) { check(index.courses.some(c => c.id === id), 'Missing course'); included.add(id); }
  }
  check(index.courses.every(c => included.has(c.id)), 'Unreferenced course');
  return index;
}
export async function validateTopicFiles(index, root) {
  const base = await realpath(root);
  for (const topic of index.courses.flatMap(c => c.topics)) {
    const file = await realpath(resolve(base, topic.file));
    check(file.startsWith(base + sep), 'Topic escapes content directory');
    const content = await readFile(file, 'utf8');
    check(text(content) && /^#\s+\S/m.test(content), `Missing Markdown heading: ${topic.file}`);
    await readLessons(dirname(resolve(root)), [{id: topic.id, file: topic.file}], {directory: basename(resolve(root))});
  }
}

export async function validateExerciseFiles(index, root) {
  const base = await realpath(root);
  async function read(file) {
    const path = await realpath(resolve(base, file));
    check(path.startsWith(base + sep), 'Exercise file escapes content directory');
    return JSON.parse(await readFile(path, 'utf8'));
  }
  for (const course of index.courses) {
    const topics = [];
    for (const topic of course.topics) {
      const exercises = topic.exercisesFile ? await read(topic.exercisesFile) : [];
      check(Array.isArray(exercises) && (!topic.exercisesFile || exercises.length > 0), 'Exercises must be a nonempty array');
      check(exercises.every(exercise => ['code', 'choice'].includes(exercise.type)), 'Exercise type required');
      topics.push({...topic, icon:undefined, explanation:['placeholder'], example:'placeholder', takeaway:'placeholder', exercises});
    }
    const used = new Set(topics.flatMap(topic => topic.exercises.map(exercise => exercise.id)));
    let next = 0;
    for (const topic of topics) if (!topic.exercises.length) {
      let id; do { id = `placeholder-${next++}`; } while (used.has(id));
      used.add(id);
      topic.exercises = [{id,title:'placeholder',prompt:'placeholder',hints:[],starter:'',check:'True',success:'placeholder',retry:'placeholder'}];
    }
    const assessment = course.assessmentFile ? await read(course.assessmentFile) : undefined;
    if (course.assessmentFile) check(assessment && typeof assessment === 'object', 'Invalid assessment');
    validateCourse({...course, icon:undefined, schemaVersion:1, topics, ...(assessment ? {assessment} : {})}, course.id);
  }
}
