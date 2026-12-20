"""Generates the Lottie JSON animations used by the portfolio (assets/lottie/*.json).

Run:  python tools/build-lottie.py
Pure standard library. Output is minified (no whitespace, 2-decimal numbers) to keep each file small.
Layer order in Lottie is top-first: the first layer in the list draws on top.
"""
import json
import math
import os

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'lottie')


def rgb(h, a=1):
    h = h.lstrip('#')
    return [round(int(h[i:i + 2], 16) / 255, 3) for i in (0, 2, 4)] + [a]


VIOLET, LILAC, PALE, INK, PANEL = '#d4d4d8', '#e8e6df', '#ffffff', '#0f0f10', '#1a1a1c'  # names kept from the first palette: VIOLET is now the lime accent
EMERALD, EM_LIGHT = '#34d399', '#a7f3d0'
ROSE, ROSE_LIGHT = '#fb7185', '#fecdd3'

EASE = {
    'lin': ((0, 0), (1, 1)),
    'io': ((0.42, 0), (0.58, 1)),
    'out': ((0.16, 1), (0.3, 1)),
    'pop': ((0.34, 1.56), (0.64, 1)),
}


def r2(v):
    return round(v, 2) if isinstance(v, float) else v


def static(v):
    return {'a': 0, 'k': v}


def anim(keys, dim=1):
    """keys: [(frame, value, ease)] - ease describes the segment that starts at this key ('hold' freezes it)."""
    out = []
    for i, (t, v, e) in enumerate(keys):
        s = list(v) if isinstance(v, (list, tuple)) else [v]
        k = {'t': t, 's': [r2(x) for x in s]}
        if i < len(keys) - 1:
            if e == 'hold':
                k['h'] = 1
            else:
                (ox, oy), (ix, iy) = EASE[e]
                k['o'] = {'x': [ox] * dim, 'y': [oy] * dim}
                k['i'] = {'x': [ix] * dim, 'y': [iy] * dim}
        out.append(k)
    return {'a': 1, 'k': out}


def prop(v, dim=1):
    """Pass a plain value for static, or a list of (t, v, ease) tuples for animated."""
    if isinstance(v, list) and v and isinstance(v[0], tuple):
        return anim(v, dim)
    return static(v)


def transform(p=(0, 0), a=(0, 0), s=(100, 100), r=0, o=100):
    return {'ty': 'tr', 'p': prop(list(p) if not isinstance(p, list) else p, 2), 'a': static(list(a)),
            's': prop(list(s) if not isinstance(s, list) else s, 2), 'r': prop(r), 'o': prop(o), 'sk': static(0), 'sa': static(0)}


def grp(items, **tr):
    return {'ty': 'gr', 'it': items + [transform(**tr)], 'nm': 'g'}


def rect(w, h, x=0, y=0, rad=0):
    return {'ty': 'rc', 'd': 1, 's': static([w, h]), 'p': static([x, y]), 'r': static(rad)}


def ellipse(w, h=None, x=0, y=0):
    return {'ty': 'el', 'd': 1, 's': static([w, h if h is not None else w]), 'p': static([x, y])}


def path(points, closed=False):
    v = [list(p) for p in points]
    z = [[0, 0]] * len(v)
    return {'ty': 'sh', 'ks': static({'i': z, 'o': z, 'v': v, 'c': closed})}


def fill(color, o=100):
    return {'ty': 'fl', 'c': static(rgb(color)), 'o': prop(o), 'r': 1}


def stroke(color, w, o=100, dash=None):
    s = {'ty': 'st', 'c': static(rgb(color)), 'o': prop(o), 'w': static(w), 'lc': 2, 'lj': 2}
    if dash:
        s['d'] = [{'n': 'd', 'nm': 'dash', 'v': static(dash[0])}, {'n': 'g', 'nm': 'gap', 'v': static(dash[1])},
                  {'n': 'o', 'nm': 'offset', 'v': static(0)}]
    return s


def trim(s=0, e=100, o=0):
    return {'ty': 'tm', 's': prop(s), 'e': prop(e), 'o': prop(o), 'm': 1}


def layer(ind, name, shapes, op, p=(0, 0), s=(100, 100), r=0, o=100, a=(0, 0)):
    return {'ddd': 0, 'ind': ind, 'ty': 4, 'nm': name, 'sr': 1,
            'ks': {'o': prop(o), 'r': prop(r), 'p': prop(list(p) if not isinstance(p, list) else p, 2), 'a': static(list(a)),
                   's': prop(list(s) if not isinstance(s, list) else s, 2)},
            'ao': 0, 'shapes': shapes, 'ip': 0, 'op': op, 'st': 0, 'bm': 0}


def comp(name, w, h, op, layers, fr=30):
    return {'v': '5.7.0', 'fr': fr, 'ip': 0, 'op': op, 'w': w, 'h': h, 'nm': name, 'ddd': 0, 'assets': [], 'layers': layers, 'markers': []}


def star(r, inner=0.28):
    pts = []
    for i in range(8):
        ang = math.pi / 4 * i - math.pi / 2
        rad = r if i % 2 == 0 else r * inner
        pts.append((round(rad * math.cos(ang), 2), round(rad * math.sin(ang), 2)))
    return path(pts, True)


# --------------------------------------------------------------------------- coding (400x300, 150 frames loop)
def coding():
    OP = 150
    rows = [(0, 110, LILAC), (18, 150, VIOLET), (18, 92, PALE), (36, 124, LILAC), (18, 70, VIOLET), (0, 54, LILAC)]
    X0, Y0, GAP, H = 62, 118, 20, 8
    lines, cursor_keys = [], []
    for k, (indent, w, col) in enumerate(rows):
        t0 = 8 + k * 17
        t1 = t0 + 13
        lines.append(grp([rect(w, H, w / 2, 0, 4), fill(col)], p=[X0 + indent, Y0 + k * GAP],
                         s=[(0, [0, 100], 'lin'), (t0, [0, 100], 'out'), (t1, [100, 100], 'lin'), (OP, [100, 100], 'lin')]))
        cursor_keys.append((t0, [X0 + indent + 3, Y0 + k * GAP], 'lin'))
        cursor_keys.append((t1, [X0 + indent + w + 5, Y0 + k * GAP], 'hold'))
    cursor_keys.append((OP, [X0 + rows[-1][0] + rows[-1][1] + 5, Y0 + 5 * GAP], 'lin'))
    # the first key must start at frame 0
    cursor_keys.insert(0, (0, [X0 + 3, Y0], 'hold'))
    code = layer(2, 'code', lines, OP, o=[(0, 100, 'lin'), (126, 100, 'io'), (142, 0, 'lin'), (OP, 0, 'lin')])
    cursor = layer(1, 'cursor', [grp([rect(3, 15, 0, 0, 1), fill(PALE)], p=cursor_keys)], OP,
                   o=[(0, 100, 'hold')] + [(f, 100 if (f // 15) % 2 == 0 else 15, 'hold') for f in range(15, 126, 15)] + [(126, 100, 'io'), (142, 0, 'lin'), (OP, 0, 'lin')])
    badge = layer(3, 'badge', [grp([path([(-9, -7), (-16, 0), (-9, 7)]), stroke(PALE, 2.6)]),
                               grp([path([(-2.5, 8), (2.5, -8)]), stroke(LILAC, 2.6)]),
                               grp([path([(9, -7), (16, 0), (9, 7)]), stroke(PALE, 2.6)]),
                               grp([rect(58, 34, 0, 0, 10), fill(PANEL), stroke(VIOLET, 2, 80)])], OP,
                  p=[(0, [334, 72], 'io'), (75, [334, 58], 'io'), (OP, [334, 72], 'io')])
    spark1 = layer(4, 'spark1', [grp([star(11), fill(PALE)])], OP, p=(46, 58),
                   s=[(0, [0, 0], 'io'), (40, [100, 100], 'io'), (80, [0, 0], 'io'), (OP, [0, 0], 'lin')])
    spark2 = layer(5, 'spark2', [grp([star(8), fill(LILAC)])], OP, p=(356, 236),
                   s=[(0, [0, 0], 'lin'), (60, [0, 0], 'io'), (100, [100, 100], 'io'), (OP, [0, 0], 'io')])
    dots = layer(6, 'dots', [grp([ellipse(11), fill(PALE, 90)], p=[60, 79]), grp([ellipse(11), fill(LILAC, 90)], p=[76, 79]),
                             grp([ellipse(11), fill(VIOLET, 90)], p=[92, 79])], OP)
    divider = layer(7, 'divider', [grp([path([(46, 96), (354, 96)]), stroke('#ffffff', 1.5, 10)])], OP)
    window = layer(8, 'window', [grp([rect(308, 196, 200, 162, 16), fill(INK), stroke(VIOLET, 2, 70)])], OP)
    halo = layer(9, 'halo', [grp([rect(326, 214, 200, 162, 24), fill(VIOLET, 9)])], OP,
                 o=[(0, 100, 'io'), (75, 55, 'io'), (OP, 100, 'io')])
    shadow = layer(10, 'shadow', [grp([ellipse(230, 14, 200, 278), fill(VIOLET, 18)])], OP)
    return comp('coding', 400, 300, OP, [cursor, code, badge, spark1, spark2, dots, divider, window, halo, shadow])


# --------------------------------------------------------------------------- tech network (300x300, 150 frames loop)
def tech():
    OP = 150
    R = 100
    spokes = []
    for i in range(6):
        ang = i * 60
        d = i * 12
        spokes.append(grp([
            grp([path([(26, 0), (R - 18, 0)]), stroke(VIOLET, 2, 55)]),
            grp([ellipse(6), fill(PALE)], p=[(0, [26, 0], 'io'), (50, [R - 20, 0], 'io'), (51, [26, 0], 'io'), (100, [R - 20, 0], 'io'), (OP, [R - 20, 0], 'lin')],
                o=[(0, 0, 'lin'), (6, 100, 'lin'), (44, 100, 'lin'), (50, 0, 'hold'), (56, 100, 'lin'), (94, 100, 'lin'), (100, 0, 'lin'), (OP, 0, 'lin')]),
            grp([ellipse(30), fill(PANEL), stroke(LILAC, 2.5)], p=[R, 0], s=[(0, [100, 100], 'io'), (40 + d // 2, [118, 118], 'io'), (80 + d // 2, [100, 100], 'io'), (OP, [100, 100], 'lin')]),
            grp([ellipse(8), fill(PALE)], p=[R, 0]),
        ], r=ang))
    net = layer(1, 'network', spokes, OP, p=(150, 150), r=[(0, 0, 'lin'), (OP, 360, 'lin')])
    core = layer(2, 'core', [grp([ellipse(62), fill(PANEL), stroke(VIOLET, 3.5)]), grp([ellipse(22), fill(LILAC)])], OP, p=(150, 150),
                 s=[(0, [100, 100], 'io'), (75, [108, 108], 'io'), (OP, [100, 100], 'io')])
    pulse = layer(3, 'pulse', [grp([ellipse(62), stroke(VIOLET, 2.5, [(0, 70, 'out'), (75, 0, 'lin'), (OP, 0, 'lin')])])], OP, p=(150, 150),
                  s=[(0, [100, 100], 'out'), (75, [190, 190], 'lin'), (OP, [190, 190], 'lin')])
    ring = layer(4, 'ring', [grp([ellipse(R * 2 + 56), stroke(VIOLET, 1.5, 40, dash=(5, 9))])], OP, p=(150, 150),
                 r=[(0, 0, 'lin'), (OP, -360, 'lin')])
    return comp('tech', 300, 300, OP, [core, net, pulse, ring])


# --------------------------------------------------------------------------- success (200x200, plays once, 60 frames)
def success():
    OP = 60
    burst = []
    for k in range(8):
        ang = k * 45 + 22.5
        burst.append(grp([grp([ellipse(7), fill(EM_LIGHT if k % 2 else EMERALD)],
                              p=[(26, [66, 0], 'out'), (50, [100, 0], 'lin'), (OP, [100, 0], 'lin')],
                              s=[(26, [100, 100], 'lin'), (50, [30, 30], 'lin'), (OP, [30, 30], 'lin')],
                              o=[(0, 0, 'hold'), (26, 100, 'lin'), (50, 0, 'lin'), (OP, 0, 'lin')])], r=ang))
    fx = layer(1, 'burst', burst, OP, p=(100, 100))
    check = layer(2, 'check', [grp([path([(70, 103), (91, 124), (132, 79)]), stroke('#ffffff', 10),
                                    trim(0, [(0, 0, 'hold'), (20, 0, 'out'), (36, 100, 'lin'), (OP, 100, 'lin')])])], OP)
    ring = layer(3, 'ring', [grp([ellipse(124), stroke(EMERALD, 8), trim(0, [(0, 0, 'out'), (22, 100, 'lin'), (OP, 100, 'lin')])])], OP,
                 p=(100, 100))
    disc = layer(4, 'disc', [grp([ellipse(116), fill(EMERALD, 22)])], OP, p=(100, 100),
                 s=[(0, [0, 0], 'hold'), (10, [0, 0], 'pop'), (28, [100, 100], 'lin'), (OP, [100, 100], 'lin')])
    return comp('success', 200, 200, OP, [fx, check, ring, disc])


# --------------------------------------------------------------------------- error (200x200, plays once, 64 frames)
def error():
    OP = 64
    shake = [(0, [100, 100], 'hold'), (38, [100, 100], 'io'), (42, [91, 100], 'io'), (46, [109, 100], 'io'), (50, [95, 100], 'io'),
             (54, [105, 100], 'io'), (58, [100, 100], 'lin'), (OP, [100, 100], 'lin')]
    x1 = layer(1, 'x1', [grp([path([(78, 78), (122, 122)]), stroke('#ffffff', 10), trim(0, [(0, 0, 'hold'), (20, 0, 'out'), (31, 100, 'lin'), (OP, 100, 'lin')])])], OP, p=shake, a=(100, 100))
    x2 = layer(2, 'x2', [grp([path([(122, 78), (78, 122)]), stroke('#ffffff', 10), trim(0, [(0, 0, 'hold'), (29, 0, 'out'), (38, 100, 'lin'), (OP, 100, 'lin')])])], OP, p=shake, a=(100, 100))
    ring = layer(3, 'ring', [grp([ellipse(124), stroke(ROSE, 8), trim(0, [(0, 0, 'out'), (22, 100, 'lin'), (OP, 100, 'lin')])])], OP,
                 p=[(0, [100, 100], 'hold'), (38, [100, 100], 'io'), (42, [91, 100], 'io'), (46, [109, 100], 'io'), (50, [95, 100], 'io'),
                    (54, [105, 100], 'io'), (58, [100, 100], 'lin'), (OP, [100, 100], 'lin')])
    disc = layer(4, 'disc', [grp([ellipse(116), fill(ROSE, 20)])], OP,
                 p=[(0, [100, 100], 'hold'), (38, [100, 100], 'io'), (42, [91, 100], 'io'), (46, [109, 100], 'io'), (50, [95, 100], 'io'),
                    (54, [105, 100], 'io'), (58, [100, 100], 'lin'), (OP, [100, 100], 'lin')],
                 s=[(0, [0, 0], 'hold'), (10, [0, 0], 'pop'), (28, [100, 100], 'lin'), (OP, [100, 100], 'lin')])
    return comp('error', 200, 200, OP, [x1, x2, ring, disc])


# --------------------------------------------------------------------------- loading spinner (120x120, 60 frames loop)
def loading():
    OP = 60
    arc = layer(1, 'arc', [grp([ellipse(80), stroke('#1a1a1c', 7),
                                trim([(0, 0, 'hold'), (30, 0, 'io'), (60, 100, 'lin')], [(0, 0, 'io'), (30, 100, 'lin'), (60, 100, 'lin')], [(0, 0, 'lin'), (60, 360, 'lin')])])], OP, p=(60, 60))
    inner = layer(2, 'inner', [grp([ellipse(48), stroke('#77787e', 4, 85), trim(0, 28)])], OP, p=(60, 60), r=[(0, 0, 'lin'), (60, -360, 'lin')])
    dot = layer(3, 'dot', [grp([ellipse(14), fill('#1a1a1c')])], OP, p=(60, 60),
                s=[(0, [70, 70], 'io'), (30, [105, 105], 'io'), (60, [70, 70], 'io')])
    track = layer(4, 'track', [grp([ellipse(80), stroke('#1a1a1c', 7, 12)])], OP, p=(60, 60))
    return comp('loading', 120, 120, OP, [dot, inner, arc, track])


def clean(o):
    if isinstance(o, float):
        return round(o, 2)
    if isinstance(o, list):
        return [clean(x) for x in o]
    if isinstance(o, dict):
        return {k: clean(v) for k, v in o.items()}
    return o


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for name, fn in [('coding', coding), ('tech', tech), ('success', success), ('error', error), ('loading', loading)]:
        data = clean(fn())
        p = os.path.join(OUT, name + '.json')
        with open(p, 'w', encoding='utf-8') as f:
            json.dump(data, f, separators=(',', ':'))
        print(name, os.path.getsize(p), 'bytes')
