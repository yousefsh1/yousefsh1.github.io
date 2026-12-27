import re, sys

STEPS = [
    ("01", "Listen", "I get to know the problem, the user and the goal.",
     "<b>1</b>start with the person, not the screen", "wire", ""),
    ("02", "Map", "I turn it into a clear journey and a list of screens.",
     "<b>2</b>one main path first", "wire", ""),
    ("03", "Wireframe", "Quick wireframes, easy to change or throw away.",
     "<b>3</b>form first, photo second", "wire", ""),
    ("04", "Design", "Visual identity, components and the final screens.",
     '<b>4</b>brand yellow <i class="chip"></i>#FABF08', "ui", ""),
    ("05", "Handoff", "Specs, components and exported assets, ready to build.",
     "<b>5</b>ready for dev \u2713", "ui", " is-sticky"),
]

def block(prefix):
    out = ['<div class="process-steps">']
    for num, word, para, note, art, extra in STEPS:
        src = "wireframe.svg" if art == "wire" else "screen.webp"
        out.append(
            f'<article class="pstep"><div class="pstep-art"><img src="{prefix}assets/process/{src}" alt="" '
            f'width="1000" height="620" loading="lazy" decoding="async"></div>'
            f'<p class="pstep-num">{num}</p><b class="pstep-word">{word}</b>'
            f'<p class="pstep-p">{para}</p>'
            f'<span class="pstep-note{extra}">{note}</span></article>'
        )
    out.append("</div>")
    return "".join(out)

for path, prefix in (("index.html", ""), ("ar/index.html", "/")):
    s = open(path, encoding="utf-8").read()
    if "process-steps" in s:
        print("already there:", path); continue
    i = s.index('<div class="process-line">')
    j = s.index("</ol></div>", i) + len("</ol></div>")
    s = s[:j] + block(prefix) + s[j:]
    open(path, "w", encoding="utf-8").write(s)
    print("inserted:", path, len(block(prefix)))
