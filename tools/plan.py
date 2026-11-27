"""Scene plan for 'What If You Could Stop Time?'.
Every element and sound is tied to a word in its sentence (word start time from src/video/timeline.json).
Run:  python3 tools/plan.py  -> src/video/scenes.json (used by Remotion) + plan.md (for review) + checks.
"""
import json, re, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TL = json.load(open(f"{ROOT}/src/video/timeline.json"))

SLOTS = {"top": (960, 130), "bottom": (960, 975), "left": (380, 540), "right": (1540, 540),
         "tl": (430, 140), "tr": (1490, 140), "bl": (430, 960), "br": (1490, 960), "center": (960, 540)}
SCENES = []

def S(i, desc, *items):
    SCENES.append({"id": i, "desc": desc, "items": list(items)})
def E(kind, at, **p):            # visual element
    return {"t": "el", "kind": kind, "at": at, **p}
def L(text, at, c="y", slot="top", size=None):   # neon label
    return {"t": "el", "kind": "label", "at": at, "text": text, "c": c, "slot": slot, **({"size": size} if size else {})}
def X(file, at, vol=None):       # sound effect
    return {"t": "sfx", "file": file, "at": at, **({"vol": vol} if vol else {})}

# ---------------- the plan ----------------
S(1, "Neon wall clock at 7:52, second hand ticking.",
  E("clock", "Imagine", mode="tick"), L("MONDAY", "Monday", "m", "top"), L("07:52 AM", "7:52", "y", "bottom"),
  X("buzz", "Imagine"), X("buzz", "Monday"), X("pop", "7:52"))
S(2, "A neon bus slides in from the right and parks.",
  E("bus", "bus", mode="in"), L("LEAVES 8:00", "eight", "y", "top"),
  X("whoosh", "bus"), X("horn", "eight"), X("buzz", "eight"))
S(3, "Kitchen outline; you (stickman) appear, then one magenta sock, a phone, then the mug in your hand.",
  E("kitchen", "You're"), E("stick", "You're", pose="stand"), E("sock", "sock"), E("phone", "phone"), E("handmug", "mug"),
  L("ONE SOCK", "sock", "m", "br"),
  X("pop", "You're"), X("buzz", "kitchen"), X("boing", "sock"), X("ding", "phone"), X("clink", "mug"))
S(4, "Big close-up of the mug, gently floating.",
  E("mug", "Not", mode="still", s=2.0), L("THE MUG", "mug", "y", "top"), X("zoom", "Not"), X("buzz", "mug"))
S(5, "Same mug: a heart lights up for grandma, then the chipped handle flashes magenta.",
  E("mug", "The", mode="still", s=2.0, anim="float"), E("icon", "grandmother", name="heart", x=1460, y=330, c="m"), L("FROM GRANDMA", "grandmother", "m", "top"),
  E("chip", "chipped"), L("CHIPPED", "chipped", "y", "br"),
  X("sparkle", "grandmother"), X("crack", "chipped", 0.4), X("buzz", "grandmother"))
S(6, "You reach out; a set of keys appears on the right.",
  E("stick", "You", pose="reach", x=820), E("icon", "keys", name="keys", x=1330, y=520, c="y", anim="swing"),
  X("pop", "You"), X("jingle", "keys", 0.8))
S(7, "Your elbow bumps the mug at the edge of the counter; it wobbles.",
  E("counter", "Your"), E("stick", "Your", pose="reach", x=700), E("mug", "Your", mode="wobble", x=1180, y=560, s=0.6),
  L("ELBOW", "elbow", "y", "tl"), X("pop", "Your"), X("clink", "clips"))
S(8, "Close-up: the mug tips over.", E("counter", "It"), E("mug", "tips", mode="tip", x=960, y=520, s=1.2), X("whoosh", "tips", 0.5))
S(9, "The mug slides toward the edge.", E("counter", "It"), E("mug", "slides", mode="slide", x=760, y=520, s=1.2), X("rustle", "slides", 0.8))
S(10, "The mug falls off the edge, spinning, with motion lines.", E("counter", "It"), E("mug", "falls", mode="fall", x=1270, y=430, s=1.0), X("whoosh", "falls"))
S(11, "Your head in profile; a thought bubble, then a ringing fire-alarm bell inside it.",
  E("head", "And"), E("icon", "thought", name="thought", x=1220, y=330, c="c"), E("icon", "alarm", name="bell", x=1220, y=330, c="m", anim="shake"),
  L("FIRE ALARM", "fire", "m", "bottom"), X("pop", "thought"), X("alarm", "alarm", 0.5))
S(12, "The mug falling in slow motion; a magenta sign.", E("mug", "Not", mode="slowfall", s=1.3), L("NOT THIS ONE", "Not", "m", "top", 90), X("buzz", "Not"))
S(13, "Closer on the falling mug; 'PLEASE' flickers on.", E("mug", "Please", mode="slowfall", s=1.7), L("PLEASE", "Please", "m", "bottom", 100), X("buzz", "Please"), X("thump", "Please", 0.6))
S(14, "A huge magenta 'STOP' sign slams on.", E("big", "Just", text="STOP", c="m"), X("buzz", "stop"), X("thump", "stop", 0.7))
S(15, "Everything freezes: the mug hangs in mid-air, freeze lines around it, the clock's second hand stops.",
  E("mug", "And", mode="frozen", s=1.3), E("freeze", "everything"), L("TIME STOPPED", "does", "m", "top"),
  X("freeze", "everything"), X("buzz", "does"))
S(16, "A neon 'HELLO THERE' sign switches on next to the frozen mug (the narrator says hi).",
  E("mug", "Well", mode="frozen", s=0.8, x=1660, y=790), E("big", "hello", text="HELLO THERE", c="y", size=130), X("buzz", "hello"))
S(17, "You in a panic pose, arms up.", E("stick", "Don't", pose="armsup"), L("DON'T PANIC", "panic", "y", "top"), X("boing", "Don't"), X("buzz", "panic"))
S(18, "A grid of six clocks, all frozen; stars appear behind for 'universe'; a sign says no hurry.",
  E("clockgrid", "clock"), E("stars", "universe"), L("NO HURRY", "hurry", "y", "bottom"),
  X("pop", "clock"), X("sparkle", "universe", 0.6), X("buzz", "hurry"))
S(19, "A film clapperboard, '×100', then a big question mark.",
  E("icon", "Movies", name="clapper", x=640, y=520, c="c", anim="clap"), L("× 100", "hundred", "y", "tr"), E("icon", "check", name="qmark", x=1320, y=540, c="m"),
  X("click", "Movies"), X("ding", "hundred"), X("pop", "check"))
S(20, "Three question marks pop in one by one with a big '3'.",
  E("qmarks", "Three"), X("pop", "Three"), X("pop", "quick"), X("pop", "questions"))
S(21, "Two neon signs: TRUE (cyan) and FALSE (magenta).",
  E("tf", "True", show="true"), E("tf", "false", show="false"), X("buzz", "True"), X("buzz", "false"))
S(22, "Quiz card '#1'.", E("big", "Number", text="#1", c="y"), X("buzz", "Number"))
S(23, "You walk through a museum of frozen stickman statues on plinths; a lamp glows 'perfectly lit'.",
  E("statues", "When"), E("stick", "walk", pose="walk", x=330, anim="walk"), E("icon", "lit", name="lamp", x=960, y=200, c="y"),
  L("FROZEN WORLD?", "frozen", "y", "bottom"),
  X("buzz", "When"), X("pop", "walk"), X("buzz", "lit"), X("pop", "statues"))
S(24, "Huge magenta FALSE with a cross.", E("tf", "False", show="false", big=True), X("wrong", "False"), X("buzz", "False"))
S(25, "A big eye; it goes dark at 'thing'.", E("eye", "You"), E("dark", "thing"), X("pop", "You"), X("powerdown", "thing"))
S(26, "The eye on the left shoots arrows at a house on the right, then the arrows get crossed out.",
  E("eye", "Seeing", x=520, s=0.7), E("icon", "world", name="house", x=1420, y=560, c="c"), E("arrows", "eyes", dir="out"), E("cross", "world", x=960, y=540),
  X("pop", "Seeing"), X("whoosh", "eyes", 0.5), X("wrong", "world", 0.6))
S(27, "Now a sun on the left sends light rays into the eye on the right.",
  E("icon", "something", name="sun", x=420, y=520, c="y", anim="spin"), E("eye", "eyes", x=1450, s=0.7), E("beam", "light", x1=560, y1=520, x2=1300, y2=520, mode="travel"),
  X("buzz", "something"), X("whoosh", "light"), X("ding", "eyes"))
S(28, "The light rays stop dead in mid-air.",
  E("icon", "And", name="sun", x=420, y=520, c="y"), E("eye", "And", x=1450, s=0.7), E("photons", "And", mode="stopping", x1=560, x2=1300, y=520, stopAt="stopped"),
  L("LIGHT STOPPED", "stopped", "m", "top"), X("freeze", "stopped"), X("buzz", "stopped"))
S(29, "Quiz card '#2'.", E("big", "Number", text="#2", c="y"), X("buzz", "Number"))
S(30, "A speaker with sound waves; the waves fade to quiet.", E("icon", "At", name="speaker", x=960, y=520, c="c"), E("waves", "At", x=1100, y=520, fade="quiet"),
  L("QUIET?", "quiet", "y", "top"), X("pop", "At"), X("buzz", "quiet"))
S(31, "TRUE sign, then 'NOT PEACEFUL' in magenta.", E("tf", "True", show="true"), L("NOT PEACEFUL", "not", "m", "bottom", 80), X("buzz", "True"), X("wrong", "not", 0.5))
S(32, "A row of air molecules; a push passes down the line like dominoes.",
  E("molecules", "Sound", mode="chain"), L("SOUND", "Sound", "y", "top"), L("PUSH", "push", "m", "bottom"),
  X("buzz", "Sound"), X("pop", "molecules"), X("tick", "bumping", 0.5), X("tick", "push", 0.5), X("tick", "line", 0.5))
S(33, "Same row, frozen: the push stops at the first molecule.", E("molecules", "Frozen", mode="chainfrozen"), E("cross", "anything", x=1300, y=540, s=0.6),
  X("freeze", "Frozen"), X("wrong", "anything", 0.5))
S(34, "Quiz card '#3'.", E("big", "Number", text="#3", c="y"), X("buzz", "Number"))
S(35, "Deep starfield; far away, one tiny clock glows magenta and stopped.",
  E("stars", "Somewhere"), E("clock", "stopped", mode="stopped", x=1300, y=400, s=0.45, c="m"),
  X("sparkle", "universe", 0.6), X("freeze", "stopped"))
S(36, "TRUE and FALSE signs flicker, a '?' between them.", E("tf", "True", show="both"), E("icon", "false", name="qmark", x=960, y=540, c="y", s=0.7), X("buzz", "True"), X("buzz", "false"))
S(37, "A yellow 'SORT OF TRUE' sign, then 'STRANGEST FACT' sparkles in magenta.",
  E("big", "sort", text="SORT OF TRUE", c="y", size=120), L("STRANGEST FACT", "strangest", "m", "bottom"), E("icon", "video", name="star", x=1600, y=520, c="m", s=0.5, anim="pulse"),
  X("buzz", "sort"), X("sparkle", "strangest"), X("pop", "video"))
S(38, "You hold a glowing star (the secret) close.", E("stick", "Hold", pose="hold"), E("icon", "Hold", name="star", x=960, y=548, c="m", anim="pulse", s=0.32), X("pop", "Hold"), X("sparkle", "Hold", 0.4))
S(39, "A glowing arrow loops ahead to a sign that says 'THE END'.", E("looparrow", "We're"), L("THE END", "end", "m", "right"), X("whoosh", "coming"), X("buzz", "end"))
S(40, "A big glowing light bulb switches on.", E("icon", "So", name="bulb", x=960, y=500, c="y", s=1.6, anim="pulse"), L("LIGHT", "light", "y", "bottom"), X("click", "So"), X("buzz", "light"))
S(41, "A beam of light streaks across the screen.", E("beam", "It's", x1=-100, y1=560, x2=2020, y2=560, mode="streak"), L("FASTEST", "fastest", "m", "top"), X("whoosh", "fastest"), X("buzz", "fastest"))
S(42, "A speed readout: 300,000 km every second, beam streaking repeatedly.",
  E("beam", "It", x1=-100, y1=770, x2=2020, y2=770, mode="streakloop"), E("big", "three", text="300,000 KM", c="y", size=150), L("EVERY SECOND", "second", "c", "bottom"),
  X("ding", "three"), X("whoosh", "covers", 0.5), X("tick", "second"))
S(43, "Earth with a dot of light racing around it, a lap counter, then you saying 'one'.",
  E("earth", "That's"), L("7.5 LAPS", "seven", "y", "tr"), E("stick", "finish", pose="talk", x=330, s=0.8), L("ONE!", "one", "c", "bl"),
  X("whoosh", "laps"), X("pop", "seven"), X("pop", "one"))
S(44, "The sun on the left, your face on the right; a light beam travels between them; '8 MINUTES'.",
  E("icon", "The", name="sun", x=330, y=520, c="y", anim="spin"), E("head", "face", x=1550, s=0.7), E("beam", "left", x1=470, y1=520, x2=1420, y2=520, mode="travel"),
  L("8 MINUTES", "eight", "y", "top"), X("buzz", "sunlight"), X("whoosh", "left"), X("ding", "eight"))
S(45, "A big eye with a baseball mitt next to it.", E("eye", "Your", x=700, s=0.8), E("icon", "mitt", name="mitt", x=1350, y=540, c="y"), X("pop", "Your"), X("pop", "mitt"))
S(46, "Inside the eye: rows of rod cells; '100 MILLION'; one particle of light hits one rod, which lights magenta.",
  E("rods", "At"), L("100 MILLION", "hundred", "y", "top"), L("ROD CELLS", "rod", "c", "bl"), E("photonhit", "single"),
  L("1 PARTICLE", "single", "m", "br"),
  X("pop", "back"), X("ding", "hundred"), X("buzz", "rod"), X("sparkle", "sensitive", 0.4), X("ding", "single"))
S(47, "The mitt on the right; a ball flies into it.", E("icon", "But", name="mitt", x=1400, y=540, c="y"), E("ball", "ball"), X("pop", "But"), X("whoosh", "moving"))
S(48, "Your face in profile; glowing particles of light hang frozen a few centimeters in front of it.",
  E("head", "The", x=1350), E("photons", "every", mode="frozenfield", x1=300, x2=1180, y=520), L("FROZEN LIGHT", "froze", "m", "top"), L("A FEW CM", "few", "y", "bl"),
  X("buzz", "moment"), X("pop", "particle"), X("freeze", "froze"), X("buzz", "few"))
S(49, "The kitchen as a faint ghost image, fading.", E("kitchen", "Your", ghost=True, anim="fade"), L("AFTERIMAGE", "afterimage", "y", "top"), X("zoom", "afterimage", 0.5))
S(50, "The kitchen outline flickers out completely.", E("kitchen", "Then", flickerOut="gone"), X("powerdown", "gone"))
S(51, "Darkness; a small sign 'NOT DIM'.", L("NOT DIM", "Not", "y", "center", 70), X("buzz", "Not", 0.4))
S(52, "Black; 'GONE' flickers and dies.", E("big", "Gone", text="GONE", c="m", size=110, flickerOut=True), X("powerdown", "Gone", 0.6))
S(53, "Sign: 'GROUND RULE', then 'WHAT IF' in magenta.", L("GROUND RULE", "ground", "y", "top", 90), E("big", "what-if", text="WHAT IF", c="m", size=140), L("NOT PHYSICS", "physics", "c", "bottom"),
  X("buzz", "ground"), X("buzz", "what-if"), X("pop", "physics"))
S(54, "You push a frozen cube; it slides, then stays put.", E("stick", "You", pose="push", x=620), E("block", "push", mode="push"), L("FROZEN", "frozen", "c", "tr"),
  X("pop", "You"), X("whoosh", "push", 0.6), X("thump", "never", 0.5))
S(55, "Push: the cube moves.", E("stick", "Push", pose="push", x=620), E("block", "move", mode="push"), X("whoosh", "move", 0.6))
S(56, "You let go: the cube stops dead.", E("stick", "Let", pose="stand", x=560), E("block", "stop", mode="stopdead"), L("STOP DEAD", "stop", "m", "top"), X("thump", "stop", 0.6))
S(57, "The rule sign glows, then a magenta price tag 'COST'.", L("THE RULE", "Remember", "y", "top"), E("icon", "because", name="tag", x=960, y=560, c="m", anim="swing", s=1.6),
  X("buzz", "Remember"), X("ding", "cost"))
S(58, "A neon stopwatch appears.", E("stopwatch", "Let's", n="00"), X("tick", "second"), X("tick", "second#2"))
S(59, "Stopwatch shows a big '0'.", E("stopwatch", "Second", n="0"), L("SECOND ZERO", "zero", "y", "top"), X("tick", "Second"), X("buzz", "zero"))
S(60, "Total darkness; one faint word.", L("DARKNESS", "Darkness", "c", "center", 60), X("powerdown", "Darkness", 0.5))
S(61, "A bedroom window with a dim moon; an eye's pupil slowly widens.",
  E("icon", "Not", name="window", x=600, y=480, c="c", dim=True), E("eye", "darkness", x=1350, s=0.6, pupil="widen", anim="widen"), X("pop", "Not", 0.5), X("pop", "adjust", 0.5))
S(62, "The pupil stays wide; a magenta cross over it.", E("eye", "There's", s=0.8, pupil="wide"), E("cross", "nothing", s=0.8), X("wrong", "nothing", 0.5))
S(63, "Black: '0 LIGHT' then 'EVERYWHERE'.", L("0 LIGHT", "Zero", "y", "center", 110), L("EVERYWHERE", "everywhere", "c", "bottom", 60), L("ALL AT ONCE", "all", "m", "top", 60), X("buzz", "Zero"), X("buzz", "everywhere", 0.4), X("buzz", "all", 0.4))
S(64, "Stopwatch '1'.", E("stopwatch", "Second", n="1"), X("tick", "Second"), X("tick", "one"))
S(65, "Black with a crossed-out speaker. (Deliberately no sound.)", E("icon", "Silence", name="speaker", x=960, y=540, c="c", cross=True))
S(66, "A heart outline starts to pulse.", E("heart", "Then"), X("thump", "thumping"))
S(67, "Head outline with the pulsing heart inside the skull; waves ripple through it.",
  E("head", "That's", x=960, s=1.2), E("heart", "heart", x=930, y=520, s=0.42), L("YOUR HEART", "heart", "m", "bl"), L("SKULL", "skull", "c", "br"))
S(68, "The heart in the middle, beating; grey stopped clocks all around it.",
  E("heart", "Right"), E("clockgrid", "clock", dim=True), L("ONLY CLOCK", "only", "m", "top"), X("buzz", "only"))
S(69, "Stopwatch '3'.", E("stopwatch", "Second", n="3"), X("tick", "Second"), X("tick", "three"))
S(70, "You with your lungs drawn on your chest; you try to inhale but nothing flows in.",
  E("stick", "You", pose="stand"), E("lungs", "breath", x=960, y=575, s=0.33, mode="tryinhale"), L("NO AIR", "nothing", "m", "top"),
  X("pop", "You"), X("whoosh", "breath", 0.4), X("wrong", "nothing", 0.5))
S(71, "A yellow 'WHY?' sign.", E("big", "Here's", text="WHY?", c="y"), X("buzz", "Here's"))
S(72, "Lungs with 'pull' arrows pointing in, then crossed out.", E("lungs", "Breathing", mode="still"), E("arrows", "pull", dir="in"), E("cross", "pull", s=0.7),
  X("pop", "Breathing"), X("wrong", "pull", 0.5))
S(73, "Lungs expand; molecules outside zoom in on their own; speed readout '500 M/S'.",
  E("lungs", "Your", mode="expand"), E("molecules", "rushes", mode="rush"), L("MAKE ROOM", "room", "c", "bottom"), L("500 M/S", "five", "y", "top"),
  X("pop", "room"), X("whoosh", "rushes"), X("pop", "molecules"), X("ding", "five"))
S(74, "A jet flies across slowly while a molecule zips past it.", E("jet", "That's"), L("FASTER", "faster", "m", "top"), X("whoosh", "faster"), X("whoosh", "jet", 0.5))
S(75, "Molecules outside the lungs hang frozen.", E("lungs", "Frozen", mode="still"), E("molecules", "Frozen", mode="frozen"), X("freeze", "Frozen"))
S(76, "Lungs expand, but stay empty inside; 'EMPTY' sign.", E("lungs", "Your", mode="expand"), L("EMPTY", "empty", "m", "top"), X("pop", "room"), X("buzz", "empty"))
S(77, "Stopwatch '5'.", E("stopwatch", "Second", n="5"), X("tick", "Second"), X("tick", "five"))
S(78, "You with a question mark above your head.", E("stick", "Something", pose="shrug"), E("icon", "stranger", name="qmark", x=960, y=230, c="y", s=0.6), X("boing", "stranger"))
S(79, "Close-up of your arm; tiny sparks tingle along it.", E("arm", "Your"), E("sparks", "tingle"), X("sparkle", "tingle", 0.5))
S(80, "An ear with wobbly lines.", E("icon", "Your", name="ear", x=960, y=540, c="c", anim="wobble"), X("boing", "ears", 0.5), X("pop", "odd"))
S(81, "A square centimeter of skin with a 1 kg weight pressing on it.",
  E("square", "Normally"), E("icon", "body", name="weight", x=960, y=380, c="y", anim="press"), L("1 KG", "kilogram", "y", "top"), L("PER CM²", "square", "c", "bl"),
  X("pop", "square"), X("thump", "kilogram", 0.6), X("buzz", "Normally", 0.4))
S(82, "Countless molecules bombard a skin surface from all sides.", E("molecules", "That", mode="bombard"), L("COUNTLESS", "countless", "y", "top"),
  X("tick", "molecules", 0.4), X("tick", "smashing", 0.4), X("tick", "instant", 0.4), X("pop", "countless"))
S(83, "The same molecules, frozen in place; nothing hits.", E("molecules", "Frozen", mode="bombardfrozen"), X("freeze", "Frozen"))
S(84, "You float among stars, as if in space.", E("stars", "So"), E("stick", "body", pose="float", anim="float"), L("OUTER SPACE", "space", "y", "top"),
  X("sparkle", "space"), X("whoosh", "stepped", 0.5))
S(85, "A space helmet, crossed out.", E("icon", "Without", name="helmet", x=960, y=520, c="c"), E("cross", "spacesuit"), X("wrong", "spacesuit", 0.6))
S(86, "A 'REAL STORY' sign.", E("big", "real", text="REAL STORY", c="y", size=130, anim="pulse"), E("icon", "person", name="star", x=1550, y=300, c="m", s=0.4), X("buzz", "real"), X("pop", "person"))
S(87, "'1966'; a vacuum chamber with a suited test subject; his hose pops loose with sparks.",
  L("1966", "1966", "y", "tl", 90), L("NASA", "NASA", "c", "tr"), E("icon", "subject", name="helmet", x=1500, y=560, c="c", s=0.6), E("chamber", "inside"), L("JIM LEBLANC", "LeBlanc", "c", "bl"), E("hose", "hose", looseAt="loose"),
  X("buzz", "1966"), X("buzz", "NASA", 0.4), X("pop", "inside"), X("pop", "LeBlanc"), X("pop", "hose", 0.4), X("hiss", "loose", 0.6))
S(88, "A timer counts up from 0 to 14 seconds.", E("timer", "He", to=14), L("CONSCIOUS", "conscious", "c", "top"), X("tick", "stayed"), X("tick", "conscious"), X("ding", "fourteen"))
S(89, "A tongue with bubbles rising off it.", E("icon", "His", name="tongue", x=960, y=600, c="m"), E("bubbles", "saliva"), L("LAST MEMORY", "memory", "y", "top"),
  X("pop", "His"), X("buzz", "memory"), X("bubble", "bubble"))
S(90, "A thermometer at 37 °C next to water that boils.", E("icon", "Because", name="thermo", x=700, y=540, c="y"), L("37 °C", "body", "y", "left"), E("pot", "water"), E("bubbles", "boils", x=1250, y=500),
  X("pop", "Because"), X("bubble", "boils"), X("buzz", "body", 0.4))
S(91, "Air flows back into the chamber; the subject stands up OK.",
  E("chamber", "His"), E("molecules", "pumped", mode="rushchamber"), L("RECOVERED", "recovered", "y", "top"),
  X("whoosh", "pumped"), X("sparkle", "recovered"))
S(92, "Stopwatch '14'.", E("stopwatch", "Second", n="14"), X("tick", "Second"), X("buzz", "fourteen"))
S(93, "A big magenta countdown from 14.", E("timer", "That's", frm=14, to=11, c="m"), L("YOUR COUNTDOWN", "countdown", "m", "top"), X("tick", "That's"), X("tick", "countdown"))
S(94, "A sun lounger, crossed out.", E("icon", "Not", name="lounger", x=960, y=560, c="c"), E("cross", "afternoon"), X("wrong", "afternoon", 0.5))
S(95, "A bank vault, crossed out.", E("icon", "Not", name="vault", x=960, y=540, c="y"), E("cross", "heist"), X("wrong", "heist", 0.5))
S(96, "You with a magenta lightning bolt (your power); you slump; the screen darkens in three steps.",
  E("stick", "About", pose="stand"), L("14 SECONDS", "fourteen", "y", "top"), E("icon", "superpower", name="bolt", x=1250, y=360, c="m", anim="pulse"),
  E("slump", "knocks"), E("dark", "dark", level=0.45), E("dark", "silence", level=0.7), E("dark", "kitchen", level=0.88),
  X("buzz", "superpower"), X("powerdown", "knocks"), X("buzz", "dark", 0.3), X("buzz", "kitchen", 0.3))
S(97, "You with a light bulb idea.", E("stick", "So", pose="stand"), E("icon", "smart", name="bulb", x=960, y=200, c="y", s=0.6, anim="pulse"), X("ding", "smart"))
S(98, "A neon switch flips.", E("switch", "go"), L("LET GO", "go", "y", "top"), X("click", "go"))
S(99, "The clock's second hand starts again; light flashes back.", E("clock", "Time", mode="tick"), E("flash", "starts"), X("whoosh", "starts"), X("tick", "again"))
S(100, "You with a big question mark: what does it feel like?", E("stick", "So", pose="shrug"), L("FEEL LIKE?", "feel", "y", "top"), X("pop", "So"), X("buzz", "feel"))
S(101, "A film frame with slow-motion trails, crossed out.", E("icon", "It's", name="film", x=960, y=540, c="c"), E("cross", "slow-motion"), X("pop", "It's"), X("wrong", "slow-motion", 0.5))
S(102, "Your outline goes dark outside while a light stays on inside your chest; an OFF/ON switch.",
  E("stick", "It's", pose="stand", outerDim="off"), E("icon", "still", name="glow", x=960, y=520, c="m", anim="pulse", s=0.4), L("OFF", "off", "c", "tl"), L("ON", "on", "m", "tr"),
  X("click", "off"), X("click", "on"))
S(103, "Light bulb, crossed out.", E("icon", "No", name="bulb", x=960, y=520, c="y", cross=True), X("buzz", "light", 0.4))
S(104, "Speaker, crossed out.", E("icon", "No", name="speaker", x=960, y=520, c="c", cross=True), X("buzz", "sound", 0.4))
S(105, "Lungs, crossed out.", E("lungs", "No", mode="still", cross=True), X("buzz", "air", 0.4))
S(106, "You alone; your heart pulses; panic lines grow; darkness closes in around you.",
  E("stick", "Just", pose="armsup"), L("ALONE", "you", "c", "tl"), E("heart", "heartbeat", x=960, y=460, s=0.3), E("panic", "panic"), E("dark", "darkness", level=0.6, vignette=True),
  X("pop", "Just"), X("thump", "heartbeat"), X("alarm", "panic", 0.25), X("powerdown", "darkness", 0.4))
S(107, "'THE STING' sign with a sharp spike.", E("big", "stings", text="THE STING", c="m", size=130), X("buzz", "stings"))
S(108, "A crowd of frozen stickmen facing away; nobody noticed.", E("crowd", "Nobody"), L("NOBODY SAW", "saw", "y", "top"), X("pop", "Nobody"), X("buzz", "saw"))
S(109, "The Earth covered in tiny people dots; '0 SECONDS'.", E("earth", "For", people=True), L("0 SECONDS", "zero", "y", "top"), X("pop", "person"), X("ding", "zero"))
S(110, "A golden trophy, then you bent over, panting, in your kitchen; 'ONLY PROOF'.",
  E("icon", "incredible", name="trophy", x=1450, y=580, c="y", anim="pulse"), E("stick", "You", pose="pant", x=760), E("kitchen", "kitchen"), L("ONLY PROOF", "proof", "m", "top"),
  X("sparkle", "incredible"), X("buzz", "proof"), X("whoosh", "breath", 0.4))
S(111, "An atom symbol and 'REAL PHYSICS'.", E("icon", "Now", name="atom", x=960, y=500, c="c", anim="spin"), L("REAL PHYSICS", "physics", "y", "bottom"), X("buzz", "physics"))
S(112, "A clock that bends like rubber.", E("clock", "Can", mode="bend"), X("boing", "bent"))
S(113, "'YES' sign.", E("big", "Yes", text="YES", c="c"), X("buzz", "Yes"))
S(114, "'A LITTLE' with tiny pinch fingers.", E("big", "Just", text="A LITTLE", c="y", size=120), X("pop", "much"))
S(115, "Two clocks: one on a speeding rocket ticks slower; one next to a heavy planet ticks slower.",
  E("icon", "Einstein", name="rocket", x=560, y=560, c="c", anim="float"), E("clock", "faster", mode="slow", x=560, y=300, s=0.4),
  E("icon", "heavy", name="planet", x=1360, y=580, c="m"), E("clock", "heavy", mode="slow", x=1360, y=300, s=0.4), L("SLOWER", "slower", "y", "bottom"),
  X("buzz", "Einstein"), X("whoosh", "faster"), X("thump", "heavy", 0.6))
S(116, "'1971'; an airliner carrying a clock flies around the globe.", L("1971", "1971", "y", "tl", 90), E("earth", "scientists", plane=True), X("buzz", "1971"), X("whoosh", "flew"), X("pop", "clocks"))
S(117, "Two clocks side by side with a magenta '≠' between them.", E("clockpair", "When"), E("big", "agreed", text="≠", c="m", size=200), X("pop", "When"), X("wrong", "agreed", 0.5))
S(118, "'BILLIONTHS OF A SECOND', then a check mark for 'as predicted'.", L("BILLIONTHS OF A SECOND", "billionths", "y", "top", 70), E("icon", "almost", name="check", x=960, y=580, c="c", s=1.4, anim="pulse"), X("buzz", "billionths"), X("ding", "predicted"))
S(119, "A GPS satellite orbits Earth; '+38 µs / DAY'.", E("earth", "The", sat=True), L("+38 µs / DAY", "thirty-eight", "y", "top"), X("pop", "satellites"), X("ding", "thirty-eight"))
S(120, "A phone map; the location pin drifts away; '10+ KM / DAY'.", E("mapdrift", "If"), L("10+ KM / DAY", "ten", "y", "top"), X("pop", "map"), X("whoosh", "drift"), X("buzz", "ten"))
S(121, "'2010'; two clocks, one raised on a 33 cm ruler, ticking faster.",
  L("2010", "2010", "y", "tl", 90), E("clockpair", "showed", raised=True), L("33 CM", "thirty-three", "y", "br"),
  X("buzz", "2010"), X("pop", "raised"), X("tick", "ticks"))
S(122, "You with a small clock at your head ticking faster than one at your feet.",
  E("stick", "Which", pose="stand"), E("clock", "head", mode="fast", x=1180, y=280, s=0.3), E("clock", "feet", mode="tick", x=1180, y=860, s=0.3),
  L("HEAD", "head", "y", "tl"), L("FEET", "feet", "c", "bl"), X("tick", "head"), X("boing", "feet"))
S(123, "The question mark from the start returns.", E("icon", "So", name="qmark", x=960, y=520, c="m", s=1.6, anim="pulse"), L("THE QUESTION", "question", "y", "bottom"), X("buzz", "question"))
S(124, "Starfield with the tiny stopped clock again.", E("stars", "Is"), E("clock", "stopped", mode="stopped", x=960, y=520, s=0.6, c="m"), X("freeze", "stopped"))
S(125, "'THE ANSWER' sign.", E("big", "answer", text="THE ANSWER", c="y", size=130), X("buzz", "answer"), X("thump", "answer", 0.4))
S(126, "A blinding magenta 'LIGHT' sign with a flash.", E("flash", "Light"), E("big", "Light", text="LIGHT", c="m", size=220), X("sparkle", "Light"), X("buzz", "Light"))
S(127, "A clock riding a light beam; its second hand slows down.", E("beam", "Einstein's", x1=-100, y1=700, x2=2020, y2=700, mode="streakloop"), E("clock", "slower", mode="slowing", x=960, y=420, s=0.8),
  L("SLOWER", "slower", "y", "top"), X("buzz", "Einstein's", 0.4), X("tick", "slower"), X("tick", "ticks"))
S(128, "The clock's hand stops completely.", E("clock", "At", mode="stopped", s=0.9), L("STOPPED", "stops", "m", "top"), X("freeze", "stops"))
S(129, "'NOT SLOW' sign.", E("big", "Not", text="NOT SLOW", c="y", size=130), X("buzz", "Not"))
S(130, "Huge magenta 'STOPPED'.", E("big", "Stopped", text="STOPPED", c="m", size=170), X("freeze", "Stopped", 0.6), X("buzz", "Stopped"))
S(131, "Sun on the left, your eye on the right; the beam connects them instantly; '0 TIME'.",
  E("icon", "If", name="sun", x=330, y=520, c="y", anim="spin"), E("eye", "eye", x=1550, s=0.6), E("beam", "leaving", x1=470, y1=520, x2=1420, y2=520, mode="instant"),
  L("SAME INSTANT", "same", "m", "top"), L("0 TIME", "zero", "y", "bottom"),
  X("buzz", "point"), X("whoosh", "leaving"), X("ding", "same"), X("buzz", "zero"))
S(132, "Your magenta lightning bolt flies over to the beam of light.", E("beam", "So", x1=900, y1=540, x2=1900, y2=540, mode="static"), E("boltfly", "belonged"), X("whoosh", "belonged"), X("sparkle", "thing"))
S(133, "A light beam enters an eye.", E("eye", "And", x=1300, s=0.8), E("beam", "exact", x1=100, y1=520, x2=1150, y2=520, mode="travel"), X("ding", "see"))
S(134, "The eye with a magenta cross: 'BLIND'.", E("eye", "You", s=0.8), E("cross", "blind", s=0.8), L("BLIND", "blind", "m", "top"), E("clock", "stopped", mode="stopped", x=1550, y=300, s=0.35, c="m"), X("wrong", "blind", 0.5), X("freeze", "stopped", 0.5))
S(135, "A beam of light with a sign 'LIGHT LIVES HERE', then 'NO TOURS'.",
  E("beam", "You", x1=-100, y1=770, x2=2020, y2=770, mode="static"), L("LIGHT LIVES HERE", "lives", "y", "top"), E("big", "tours", text="NO TOURS", c="m", size=120),
  X("buzz", "lives"), X("wrong", "tours", 0.5))
S(136, "The kitchen flickers back on.", E("kitchen", "Back"), X("buzz", "kitchen"))
S(137, "The mug hits the floor and breaks into three pieces.", E("mug", "The", mode="break", s=1.3), L("3 PIECES", "three", "y", "top"), X("crack", "hits", 0.6), X("clink", "breaks"))
S(138, "You shrug; 'SAVED: 0'.", E("stick", "You", pose="shrug"), L("SAVED: 0", "nothing", "y", "top"), X("boing", "nothing"))
S(139, "The bus pulls away; you stand panting in one magenta sock.",
  E("bus", "bus", mode="out"), E("stick", "while", pose="pant", x=520), E("sock", "sock", x=520), L("ONE SOCK", "sock", "m", "bl"),
  X("horn", "bus", 0.4), X("whoosh", "leaves"), X("boing", "sock"))
S(140, "A single neon line draws across the screen.", E("line", "line"), X("whoosh", "line", 0.6))
S(141, "Four icons light up in turn: crossed eye, crossed ear, crossed lungs, a 14-second timer.",
  E("summary", "Blind"), L("14 SECONDS", "fourteen", "y", "bottom"),
  X("buzz", "Blind"), X("buzz", "deaf"), X("buzz", "breathless"), X("ding", "fourteen"))
S(142, "A clock ticking normally.", E("clock", "You", mode="tick"), X("tick", "can't"), X("tick", "time"))
S(143, "You sit calmly; '1 MINUTE'.", E("stick", "But", pose="sit"), L("1 MINUTE", "minute", "y", "top"), X("pop", "minute"))
S(144, "You stand outside under a big glowing sun.", E("icon", "Go", name="sun", x=1450, y=280, c="y", anim="spin", s=1.2), E("stick", "outside", pose="armsup", x=760), X("sparkle", "sun"), X("pop", "outside"))
S(145, "Light travels from the Sun across empty space to you; '150 MILLION KM'; then '0 TIME' from its view.",
  E("icon", "That", name="sun", x=260, y=500, c="y", anim="spin"), E("stars", "empty"), E("stick", "reach", pose="stand", x=1620, s=0.8), E("beam", "crossed", x1=400, y1=500, x2=1520, y2=500, mode="travel"),
  L("150 MILLION KM", "hundred", "y", "top"), L("0 TIME", "no", "m", "bottom"),
  X("whoosh", "crossed"), X("ding", "hundred"), X("sparkle", "empty", 0.4), X("ding", "no"))
S(146, "You with arms up as warm light particles stream past.", E("stick", "Enjoy", pose="armsup"), E("photons", "moving", mode="flow", x1=0, x2=1920, y=400), X("sparkle", "moving"))
S(147, "A brain with a crack; then a big neon SUBSCRIBE button.", E("icon", "broke", name="brain", x=600, y=520, c="m"), E("subscribe", "subscribe"), X("crack", "broke", 0.4), X("click", "subscribe"), X("buzz", "subscribe"))
S(148, "You ask the question, a '?' lights up; then a fridge appears, opens, and the light inside never comes on (it sputters and fails).",
  E("stick", "anyone", pose="talk", x=380, s=1.0), E("icon", "stopping", name="qmark", x=560, y=280, c="y", s=0.45), E("fridge", "tell"), L("NO LIGHT", "never", "m", "top"), X("pop", "anyone"), X("pop", "stopping"), X("buzz", "tell", 0.4), X("click", "opening"), X("buzz", "never", 0.5), X("powerdown", "coming", 0.4))

# ---------------- resolve times + checks ----------------
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())

def word_time(sent, at):
    nth = 0
    if "#" in at:
        at, k = at.split("#"); nth = int(k) - 1
    target = norm(at)
    c = 0
    for w in sent["words"]:
        if norm(w["w"]).startswith(target):
            if c == nth: return w["s"], w["w"]
            c += 1
    raise SystemExit(f"Scene {sent['id']}: word '{at}' not found in: {sent['text']}")

assert [s["id"] for s in SCENES] == list(range(1, len(TL) + 1)), "every sentence needs exactly one scene"
out, problems = [], []
for k, sc in enumerate(SCENES):
    sent = TL[k]
    start = 0.0 if k == 0 else round(TL[k]["start"] - 0.15, 3)
    end = round(TL[k + 1]["start"] - 0.15, 3) if k + 1 < len(TL) else round(sent["end"] + 1.2, 3)
    els, sfx = [], []
    for it in sc["items"]:
        t, word = word_time(sent, it["at"])
        t = max(start, round(t - 0.03, 3))
        d = {kk: v for kk, v in it.items() if kk not in ("t", "at")}
        d["time"] = t; d["word"] = word
        (els if it["t"] == "el" else sfx).append(d)
    # checks: idle gaps (> 2 s with nothing new, unless something animates continuously)
    MOVING = {"clock", "beam", "photons", "molecules", "earth", "timer", "heart", "stars", "bus", "statues", "waves", "jet", "bubbles", "lungs", "mapdrift", "panic", "sparks", "stopwatch", "looparrow", "rods", "block", "clockpair", "summary", "fridge"}
    # something that keeps moving only covers the time AFTER it appears
    mv = [e["time"] for e in els if e["kind"] in MOVING or e.get("anim")]
    cover = min(mv) if mv else end
    times = sorted({start} | {e["time"] for e in els} | {s["time"] for s in sfx} | {cover})
    times = [t for t in times if t <= cover] + [cover]
    gap = max(b - a for a, b in zip(times, times[1:]))
    # pacing rule: a NEW visual at least every 4 s, even when something keeps moving
    tnew = sorted({start} | {e["time"] for e in els}) + [end]
    gapnew = max(b2 - a2 for a2, b2 in zip(tnew, tnew[1:]))
    if gapnew > 4.0:
        problems.append(f"scene {sc['id']}: {gapnew:.1f}s with no new visual (rule: every 2-4 s)")
    if gap > 2.0:
        problems.append(f"scene {sc['id']}: {gap:.1f}s with nothing new")
    # label overlap / off-screen
    boxes = []
    for e in els:
        if e["kind"] != "label": continue
        x, y = SLOTS[e["slot"]]; size = e.get("size", 64)
        w = len(e["text"]) * size * 0.72 + size; h = size * 1.4
        if x - w / 2 < 40 or x + w / 2 > 1880: problems.append(f"scene {sc['id']}: label '{e['text']}' runs off screen")
        for (bx, by, bw, bh, bt) in boxes:
            if abs(x - bx) < (w + bw) / 2 and abs(y - by) < (h + bh) / 2:
                problems.append(f"scene {sc['id']}: '{e['text']}' overlaps '{bt}'")
        boxes.append((x, y, w, h, e["text"]))
    if len(boxes) > 3: problems.append(f"scene {sc['id']}: more than 3 labels")
    out.append({"id": sc["id"], "start": start, "end": end, "text": sent["text"], "desc": sc["desc"], "elements": els, "sfx": sfx, "words": sent["words"]})

json.dump({"slots": SLOTS, "scenes": out}, open(f"{ROOT}/src/video/scenes.json", "w"), indent=1)

fmt = lambda t: f"{int(t // 60)}:{t % 60:05.2f}"
md = ["# Video plan: What If You Could Stop Time?", "",
      f"{len(out)} scenes, one per sentence. Times are when each thing appears, taken from the exact word in the voiceover.",
      "Text = on-screen neon labels (magenta = key idea, yellow = numbers/secondary, cyan = other). Sound = sound effect.", ""]
for s in out:
    md.append(f"### Scene {s['id']}  ·  {fmt(s['start'])}–{fmt(s['end'])}")
    md.append(f"> {s['text']}")
    md.append(f"- **Visual:** {s['desc']}")
    labs = [f"`{e['text']}` on *{e['word'].strip('.,?!')}* ({fmt(e['time'])})" for e in s["elements"] if e["kind"] == "label"]
    bigs = [f"`{e['text']}` on *{e['word'].strip('.,?!')}* ({fmt(e['time'])})" for e in s["elements"] if e["kind"] == "big"]
    if labs or bigs: md.append(f"- **Text:** {', '.join(bigs + labs)}")
    if s["sfx"]: md.append(f"- **Sound:** {', '.join(f'{x['file']} on *{x['word'].strip(chr(46)+chr(44)+chr(63)+chr(33))}*' for x in s['sfx'])}")
    else: md.append("- **Sound:** none (deliberate silence)")
    md.append("")
open(f"{ROOT}/plan.md", "w").write("\n".join(md))
kinds = sorted({e["kind"] if e["kind"] != "icon" else "icon:" + e["name"] for s in out for e in s["elements"]})
print(f"{len(out)} scenes, {sum(len(s['elements']) for s in out)} visual/text elements, {sum(len(s['sfx']) for s in out)} sound effects")
print("problems:", len(problems)); [print("  ", p) for p in problems]
print("element kinds:", ", ".join(kinds))
