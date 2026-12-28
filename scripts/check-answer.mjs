import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const folder = process.argv[2]
if (!folder) throw new Error('Укажи путь к папке диагностики')
const answer = await readFile(join(folder, 'answer.md'), 'utf8')
const sections = answer.split(/^#{1,2} .+$/m).slice(1)
if (sections.length !== 3 || sections.some(section => !section.trim())) {
  throw new Error('Заполни все три раздела answer.md, сохрани заголовки')
}
console.log('Три раздела заполнены. Содержание проверяется на ревью.')
