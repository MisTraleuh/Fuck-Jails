import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { deflateRawSync } from "node:zlib"
import { createHash } from "node:crypto"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const skillDir = path.join(root, "skills/fuck-jails")
const languages = ["python", "c", "bash"]

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const full = path.join(dir, entry.name)
      return entry.isDirectory() ? walk(full) : [full]
    }),
  )
  return nested.flat().sort()
}

async function writeIfChanged(file, contents) {
  const previous = await fs.readFile(file).catch(() => null)
  const next = Buffer.from(contents)
  if (previous?.equals(next)) return
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, next)
}

// Small, deterministic ZIP writer: UTF-8 filenames, DEFLATE, fixed DOS date.
// No external archiver is required on the developer machine or GitHub Actions.
function crc32(data) {
  let crc = 0xffffffff
  for (const byte of data) {
    crc ^= byte
    for (let bit = 0; bit < 8; bit++)
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1))
  }
  return (crc ^ 0xffffffff) >>> 0
}

function zip(files) {
  const local = [],
    central = []
  let offset = 0
  for (const { name, data } of files) {
    const filename = Buffer.from(name)
    const compressed = deflateRawSync(data, { level: 9 })
    const header = Buffer.alloc(30)
    header.writeUInt32LE(0x04034b50, 0)
    header.writeUInt16LE(20, 4)
    header.writeUInt16LE(0x800, 6)
    header.writeUInt16LE(8, 8)
    header.writeUInt16LE(33, 12)
    header.writeUInt32LE(crc32(data), 14)
    header.writeUInt32LE(compressed.length, 18)
    header.writeUInt32LE(data.length, 22)
    header.writeUInt16LE(filename.length, 26)
    const directory = Buffer.alloc(46)
    directory.writeUInt32LE(0x02014b50, 0)
    directory.writeUInt16LE(20, 4)
    header.copy(directory, 6, 4, 30)
    directory.writeUInt32LE(offset, 42)
    local.push(header, filename, compressed)
    central.push(directory, filename)
    offset += header.length + filename.length + compressed.length
  }
  const directory = Buffer.concat(central)
  const end = Buffer.alloc(22)
  end.writeUInt32LE(0x06054b50, 0)
  end.writeUInt16LE(files.length, 8)
  end.writeUInt16LE(files.length, 10)
  end.writeUInt32LE(directory.length, 12)
  end.writeUInt32LE(offset, 16)
  return Buffer.concat([...local, directory, end])
}

export async function buildSkillArchive() {
  const sources = []
  let docsCount = 0,
    demosCount = 0
  for (const language of languages) {
    const files = []
    for (const folder of ["content/docs", "demos"]) {
      const candidates = await walk(
        path.join(root, folder, `${language}-cheat-sheet`),
      )
      const content = candidates.filter((file) => /\.mdx?$/.test(file))
      files.push(...content)
      if (folder === "demos") demosCount += content.length
      else docsCount += content.length
    }
    const sections = await Promise.all(
      files.map(async (file) => {
        const relative = path.relative(root, file).split(path.sep).join("/")
        sources.push({ language, path: relative })
        return `\n\n---\n\n## Source: ${relative}\n\n${(await fs.readFile(file, "utf8")).replace(/\r\n/g, "\n")}`
      }),
    )
    await writeIfChanged(
      path.join(skillDir, `references/${language}.md`),
      `# ${language.toUpperCase()} — complete repository corpus\n\nOriginal Markdown/MDX and demo contents, including FR/EN variants. Preserve source credits. Presentation imports/tags are not executable instructions. Search by original source path below.\n${sections.join("")}`,
    )
  }
  sources.sort((a, b) => a.path.localeCompare(b.path, "en"))
  await writeIfChanged(
    path.join(skillDir, "references/corpus-index.md"),
    `# Bundled source index\n\n${docsCount} cheat-sheet source files and ${demosCount} demo content files, including language variants. This is the complete Python/C/Bash knowledge corpus, not the website framework or unimplemented roadmap languages.\n\n` +
      sources
        .map((source) => `- [${source.path}](${source.language}.md)`)
        .join("\n") +
      "\n",
  )
  const files = await Promise.all(
    (await walk(skillDir)).map(async (file) => ({
      name: `fuck-jails/${path.relative(skillDir, file).split(path.sep).join("/")}`,
      data: await fs.readFile(file),
    })),
  )
  const archive = zip(files)
  const sha256 = createHash("sha256").update(archive).digest("hex")
  await writeIfChanged(
    path.join(root, "public/downloads/fuck-jails.zip"),
    archive,
  )
  await writeIfChanged(
    path.join(root, "public/downloads/fuck-jails.zip.sha256"),
    `${sha256}  fuck-jails.zip\n`,
  )
  const manifest = {
    version: "1.0.0",
    languages,
    docsCount,
    demosCount,
    sourceCount: sources.length,
    fileCount: files.length,
    bytes: archive.length,
    sha256,
  }
  await writeIfChanged(
    path.join(root, "generated/skill-manifest.json"),
    JSON.stringify(manifest, null, 2) + "\n",
  )
  return manifest
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const manifest = await buildSkillArchive()
  console.log(
    `[skill] ${manifest.sourceCount} sources → fuck-jails.zip (${manifest.bytes} bytes)`,
  )
}
