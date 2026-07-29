import { readFile, readdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { gzipSync } from 'node:zlib'

const root = path.resolve(process.argv[2] || 'dist')
const output = process.argv[3]
const assets = path.join(root, 'assets')
const files = await Promise.all(
  (await readdir(assets)).map(async (name) => {
    const details = await stat(path.join(assets, name))
    const content = await readFile(path.join(assets, name))
    return {
      name,
      bytes: details.size,
      gzipBytes: gzipSync(content).length,
      extension: path.extname(name),
    }
  }),
)
const totals = files.reduce(
  (result, file) => {
    result[file.extension] = (result[file.extension] || 0) + file.bytes
    return result
  },
  {},
)
const sorted = [...files].sort((left, right) => right.bytes - left.bytes)
const html = await readFile(path.join(root, 'index.html'), 'utf8')
const initialNames = [...html.matchAll(/\/assets\/([^"']+)/g)].map(
  (match) => match[1],
)
const dashboardChunk = files.find((file) =>
  file.name.startsWith('dashboard-charts-'),
)
const dashboardImporters = dashboardChunk
  ? await Promise.all(
      files
        .filter((file) => file.extension === '.js')
        .map(async (file) => ({
          file,
          content: await readFile(path.join(assets, file.name), 'utf8'),
        })),
    ).then((items) =>
      items
        .filter((item) => item.content.includes(dashboardChunk.name))
        .map((item) => item.file),
    )
  : []
const fileByName = new Map(files.map((file) => [file.name, file]))
const contentByName = new Map(
  await Promise.all(
    files
      .filter((file) => file.extension === '.js')
      .map(async (file) => [
        file.name,
        await readFile(path.join(assets, file.name), 'utf8'),
      ]),
  ),
)
const dependencyNames = (name) => {
  const content = contentByName.get(name) || ''
  const names = []
  for (const match of content.matchAll(/import\(["']\.\/([^"']+)["']\)|from["']\.\/([^"']+)["']/g)) {
    const dependency = match[1] || match[2]
    if (fileByName.has(dependency)) names.push(dependency)
  }
  return names
}
const routeSeeds = dashboardImporters.map((file) => file.name)
const seen = new Set(routeSeeds)
const pending = [...routeSeeds]
while (pending.length) {
  const current = pending.shift()
  for (const dependency of dependencyNames(current)) {
    if (!seen.has(dependency)) {
      seen.add(dependency)
      pending.push(dependency)
    }
  }
}
const dashboardRouteAssets = [...seen]
  .map((name) => fileByName.get(name))
  .filter(Boolean)
  .filter((file) => !initialNames.includes(file.name))
const report = {
  generatedAt: new Date().toISOString(),
  totals,
  largest: sorted.slice(0, 15),
  initialAssets: files.filter((file) => initialNames.includes(file.name)),
  dashboardChunk,
  dashboardRouteAssets,
  dashboardRouteTotals: dashboardRouteAssets.reduce(
    (result, file) => ({
      bytes: result.bytes + file.bytes,
      gzipBytes: result.gzipBytes + file.gzipBytes,
    }),
    { bytes: 0, gzipBytes: 0 },
  ),
}
const serialized = `${JSON.stringify(report, null, 2)}\n`
if (output) await writeFile(path.resolve(output), serialized, 'utf8')
process.stdout.write(serialized)
