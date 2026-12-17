"""Package a freshly built LAN release without including any local user records."""
import argparse
import hashlib
import os
import re
from pathlib import Path
import subprocess
import tempfile
import zipfile


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("output", type=Path)
parser.add_argument("--base", required=True, help="published base commit")
parser.add_argument("--expect-head", help="verified integration commit")
parser.add_argument("--tests-passed", type=int)
parser.add_argument("--play-only", action="store_true", help="omit the developer patch from the player archive")
parser.add_argument("--top-folder", help="put every packaged file in this single Windows-safe root folder")
args = parser.parse_args()
if args.top_folder and not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_-]{0,62}", args.top_folder):
    parser.error("--top-folder must be one simple Windows-safe folder name")
prefix = f"{args.top_folder}/" if args.top_folder else ""
root = Path(__file__).resolve().parents[1]
output = args.output.resolve()


def git(*args, **kwargs):
    return subprocess.check_output(["git", "-C", str(root), *args], **kwargs)


base = git("rev-parse", "--verify", args.base + "^{commit}").decode().strip()
head = git("rev-parse", "HEAD").decode().strip()
source_tree = git("rev-parse", "HEAD^{tree}").decode().strip()
if args.expect_head:
    assert head == args.expect_head, "The release HEAD differs from the verified commit"
assert not git("status", "--porcelain"), "The release checkout must be clean"
git("merge-base", "--is-ancestor", base, head)
git("diff", "--check", base, head)
patch = git("diff", "--binary", base, head)
assert patch.startswith(b"diff --git "), "No changes to package"
with tempfile.TemporaryDirectory(prefix="vch404-index-") as tmp:
    env = dict(os.environ, GIT_INDEX_FILE=str(Path(tmp) / "index"))
    git("read-tree", base, env=env)
    git("apply", "--cached", "--check", "-", input=patch, env=env)
    git("apply", "--cached", "-", input=patch, env=env)
    rebuilt = git("write-tree", env=env).decode().strip()
    assert rebuilt == source_tree, "The patch did not reconstruct this exact source tree"

dist = root / "dist"
assert (dist / "index.html").is_file(), "Run pnpm build before packaging"
ws = (root / "node_modules" / "ws").resolve()
assert (ws / "LICENSE").is_file(), "Install the pinned dependencies before packaging"
runtime_ws = ["LICENSE", "package.json", "index.js", "wrapper.mjs", "browser.js"]
paths = {
    relative: root / relative
    for relative in ("server.mjs", "host.mjs", "Start-404.cmd")
}
for file in sorted(dist.rglob("*")):
    if file.is_file():
        assert not file.is_symlink()
        paths[file.relative_to(root).as_posix()] = file
for file in [ws / f for f in runtime_ws] + sorted((ws / "lib").glob("*.js")):
    assert file.is_file() and not file.is_symlink()
    paths["node_modules/ws/" + file.relative_to(ws).as_posix()] = file

readme = (root / "README.md").read_text(encoding="utf-8")
readme += """
## Что в готовом архиве

На Windows распакуйте архив целиком, не запускайте файл из окна архиватора.
Если уже открыто окно прежнего запуска, сначала закройте его. Откройте
Start-404.cmd из распакованной папки игры.
Ведущему с установленной Node.js 24 LTS осталось открыть Start-404.cmd.
Папка node_modules/ws включена вместе с лицензией: pnpm и скачивание
библиотек для готового запуска не нужны. Напарник ничего из архива
не устанавливает и открывает адрес ведущего в браузере.

Голосовые файлы находятся в dist/voices. Клипы подготовлены локально с
Vosk TTS 0.3.61 и vosk-model-tts-ru-0.9-multi (Apache-2.0). Атрибуция и
лицензия: dist/voices/ATTRIBUTION.txt и dist/voices/APACHE-2.0.txt.
Движок и модель в архив не входят. Если звук недоступен, субтитры остаются.
"""
if not args.play_only:
    readme += "\nПолный патч к исходникам: 0001-rework-404.patch. Применяйте его к чистой\nкопии на указанной базовой версии с помощью git apply --check, затем git apply.\n"
readme += f"\nБаза: {base}.\nСборка: {head}.\n"
if args.tests_passed is not None:
    readme += f"Автоматические тесты исходников: {args.tests_passed} прошли.\n"
readme += "Настоящий сеанс Radmin VPN на двух Windows-ПК не проверялся.\n"

with zipfile.ZipFile(output, "x", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as archive:
    archive.writestr(prefix + "README_RU.md", readme)
    if not args.play_only:
        archive.writestr(prefix + "0001-rework-404.patch", patch)
    for name, file in paths.items():
        archive.write(file, prefix + name)
with zipfile.ZipFile(output) as archive:
    assert archive.testzip() is None, "A ZIP entry failed its CRC check"
    expected = {"README_RU.md", *paths}
    if not args.play_only:
        expected.add("0001-rework-404.patch")
        assert archive.read(prefix + "0001-rework-404.patch") == patch
    assert set(archive.namelist()) == {prefix + name for name in expected}
    assert len({name.casefold() for name in archive.namelist()}) == len(expected)
    assert archive.read(prefix + "README_RU.md") == readme.encode()
    for name, file in paths.items():
        assert archive.read(prefix + name) == file.read_bytes(), name
print(f"{output}: {len(expected)} verified entries, {output.stat().st_size} bytes")
print("SHA256:", hashlib.sha256(output.read_bytes()).hexdigest())
