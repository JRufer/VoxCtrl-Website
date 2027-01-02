#!/usr/bin/env python3
"""Write commands.html from VoxCtrl's command library.

    python3 scripts/build-commands.py ../VoxCtrl

Reads library/commands/ and the category names in a VoxCtrl checkout. The
header, footer and shared tags are taken from releases.html, so run it again
after changing those too.
"""
import html
import json
import re
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
app = Path(sys.argv[1])
e = html.escape

source = (app / "src/lib/Settings/command-library.ts").read_text()
categories = re.findall(r'\{ id: "(\w+)", label: "([^"]+)" \}', source)
commands = {}
for path in sorted((app / "library/commands").glob("*/*.json")):
    commands.setdefault(path.parent.name, []).append(json.loads(path.read_text()))
missing = set(commands) - {c for c, _ in categories}
if missing or not commands:
    sys.exit(f"categories without a name: {missing or 'no commands found'}")
total = sum(map(len, commands.values()))


def card(c):
    sample = f' <span>{e(c["sample"])}</span>' if c.get("sample") else ""
    platforms = c.get("platforms", ["linux", "windows"])
    only = f'<p class="cmd-only">{platforms[0].capitalize()} only</p>' if len(platforms) == 1 else ""
    words = " ".join(c["say"] + c.get("tags", [])).lower()
    return (
        f'          <li class="cmd" data-os="{" ".join(platforms)}" data-words="{e(words)}">\n'
        f'            <h3>{e(c["title"])}</h3>\n'
        f'            <p class="cmd-say">“Hey Vox, {e(c["say"][0])}{sample}”</p>\n'
        f'            <p>{e(c["about"])}</p>{only}\n'
        f"          </li>"
    )


sections, chips = [], []
for cid, label in categories:
    found = sorted(commands.get(cid, []), key=lambda c: c["title"].lower())
    if not found:
        continue
    chips.append(f'<li><a href="#{cid}">{e(label)}</a></li>')
    cards = "\n".join(map(card, found))
    sections.append(f'''        <section class="cmd-group" id="{cid}" aria-labelledby="{cid}-title">
          <h2 id="{cid}-title">{e(label)}</h2>
          <ul class="cmd-grid">
{cards}
          </ul>
        </section>''')

main = f'''<main id="main" tabindex="-1">
    <div class="wrap page-intro">
      <h1>Voice command library</h1>
      <p class="lead">VoxCtrl comes with {total} ready-made voice commands for Linux and Windows. Find one here, add it in Settings → Output Commands → Browse the Library, and change what you say to anything you like.</p>
    </div>

    <section class="section-tight">
      <div class="wrap">
        <form class="cmd-search" role="search" hidden>
          <label for="cmd-q">Search the commands</label>
          <input id="cmd-q" type="search" placeholder="music, email, screenshot…" autocomplete="off">
          <label class="cmd-os">For <select id="cmd-os"><option value="">Linux and Windows</option><option value="linux">Linux</option><option value="windows">Windows</option></select></label>
          <p id="cmd-count" role="status">{total} commands</p>
        </form>
        <ul class="chips cmd-jump" aria-label="Kinds of command">{"".join(chips)}</ul>
{chr(10).join(sections)}
        <p class="cmd-none" hidden>No command matches that. You can also make your own in Settings → Output Commands.</p>
        <h2>What a command can and can't do</h2>
        <p>The words you say after a command's name are only ever used as text: in a search, a note or a message. They never choose which program runs. AI helpers use a model you run or choose yourself, and their reply is only spoken, typed or copied. Some commands need a program or an account of your own, which the app tells you about before you add them.</p>
        <div class="btn-row"><a class="btn btn-primary" href="download.html">Download VoxCtrl</a><a class="btn btn-ghost" href="docs/routing.html">How output commands work</a></div>
      </div>
    </section>
  </main>'''

title = "Voice command library · VoxCtrl"
about = f"{total} ready-made voice commands for Linux and Windows: open apps, search the web, take notes, control sound and windows, run routines."
page = (SITE / "releases.html").read_text()
page = re.sub(r"<main.*</main>", lambda _: main, page, flags=re.S)
page = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", page)
page = re.sub(r'((?:og|twitter):title" content=")[^"]*', lambda m: m[1] + title, page)
page = re.sub(r'((?:name="|og:|twitter:)description" content=")[^"]*', lambda m: m[1] + about, page)
page = page.replace("https://voxctrl.com/releases.html", "https://voxctrl.com/commands.html")
page = page.replace('data-page="releases"', 'data-page="commands"').replace(' aria-current="page"', "")
page = page.replace('<script src="js/site.js" defer></script>', '<script src="js/site.js" defer></script>\n  <script src="js/commands.js" defer></script>')
(SITE / "commands.html").write_text(page)
print(f"commands.html: {total} commands")
