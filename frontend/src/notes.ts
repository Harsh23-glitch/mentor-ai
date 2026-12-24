import type { Passage } from './retrieval'

export async function extract(file: File): Promise<Passage[]> {
  if (!file.name.toLowerCase().endsWith('.pdf') || file.size > 5 * 1024 * 1024)
    throw Error('Choose a PDF up to 5 MB.')
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default
  const task = pdf.getDocument({data: await file.arrayBuffer(), useSystemFonts: true, stopAtErrors: true})
  try {
    const doc = await task.promise
    if (doc.numPages > 40) throw Error('Use a PDF with at most 40 pages.')
    const output: Passage[] = []
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i)
      const text = (await page.getTextContent()).items.map(item => 'str' in item ? item.str : '').join(' ').trim()
      page.cleanup()
      if (text.length > 20000) throw Error('Too much text on one page. Try a shorter document.')
      for (let start = 0; start < text.length; start += 700)
        output.push({source: 'Page ' + i, text: text.slice(start, start + 780)})
    }
    if (!output.length) throw Error('No selectable text found. Try a text-based PDF.')
    return output
  } finally { await task.destroy() }
}
