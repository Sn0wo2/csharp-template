const { spawnSync } = require("node:child_process")

const args = process.argv.slice(2)
const targetIndex = args.findIndex((arg) => arg.startsWith("-Dtarget="))
const prefixIndex = args.indexOf("-p")
const [arch, os, abi = ""] = targetIndex === -1 ? [] : args[targetIndex].slice(9).split("-")
const ridArch = { x86_64: "x64", aarch64: "arm64" }[arch]
const ridOs = { linux: abi.startsWith("musl") ? "linux-musl" : "linux", macos: "osx", windows: "win" }[os]
const prefix = prefixIndex === -1 ? undefined : args[prefixIndex + 1]
if (!ridArch || !ridOs || !prefix) {
  console.error(`ERROR: Expected -Dtarget=<x86_64|aarch64>-<linux|macos|windows>[-abi] -p <prefix>, got: ${args.join(" ")}`)
  process.exit(1)
}

const result = spawnSync(
  "dotnet",
  [
    "publish",
    "src/CSharpTemplate",
    "-c",
    "Release",
    "-r",
    `${ridOs}-${ridArch}`,
    "--self-contained",
    "-p:PublishSingleFile=true",
    "-p:PublishTrimmed=true",
    "-p:DebugType=none",
    "-o",
    `${prefix}/bin`,
    "--artifacts-path",
    `${prefix}/artifacts`,
    ...args.filter((_, i) => i !== targetIndex && i !== prefixIndex && i !== prefixIndex + 1),
  ],
  { stdio: "inherit" },
)
if (result.error) console.error(`ERROR: dotnet publish failed: ${result.error.message}`)
process.exit(result.status ?? 1)
