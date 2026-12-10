import hljs from 'highlight.js/lib/core'
import python from 'highlight.js/lib/languages/python'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import go from 'highlight.js/lib/languages/go'
import rust from 'highlight.js/lib/languages/rust'
import c from 'highlight.js/lib/languages/c'
import cpp from 'highlight.js/lib/languages/cpp'
import java from 'highlight.js/lib/languages/java'
import csharp from 'highlight.js/lib/languages/csharp'
import php from 'highlight.js/lib/languages/php'

hljs.registerLanguage('python', python)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('go', go)
hljs.registerLanguage('rust', rust)
hljs.registerLanguage('c', c)
hljs.registerLanguage('cpp', cpp)
hljs.registerLanguage('java', java)
hljs.registerLanguage('csharp', csharp)
hljs.registerLanguage('php', php)

/**
 * Highlights a code snippet and returns one HTML string per line,
 * keeping open highlight.js spans balanced across line breaks.
 */
export function highlightLines(code: string, language: string): string[] {
  const normalized = code.replace(/\r\n/g, '\n')
  const html = hljs.getLanguage(language)
    ? hljs.highlight(normalized, { language, ignoreIllegals: true }).value
    : normalized
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')

  const rawLines = html.split('\n')
  const openStack: string[] = []

  return rawLines.map((line) => {
    const prefix = openStack.join('')
    const tagRegex = /<\/?span[^>]*>/g
    let match: RegExpExecArray | null
    while ((match = tagRegex.exec(line)) !== null) {
      const tag = match[0]
      if (tag.startsWith('</')) {
        openStack.pop()
      } else {
        openStack.push(tag)
      }
    }
    const suffix = '</span>'.repeat(openStack.length)
    return prefix + (line || ' ') + suffix
  })
}
