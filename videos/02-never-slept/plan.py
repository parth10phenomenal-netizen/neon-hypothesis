"""Scene plan for video 2: What If You Never Slept Again? (Hour by Hour)
Run:  python3 videos/02-never-slept/plan.py   -> scenes.json + plan.md here, plus checks.
Photos are named v02-<n> (see photos-needed.md); a missing photo is left out until it is uploaded.
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tools"))
from planlib import S, E, L, X, build

P = lambda n, at, **k: E("photo", at, name=f"v02-{n}", **k)  # full-screen photo + neon outlines
STICK = dict(x=960, y=720)

# ---------------- hook ----------------
S(1, "PHOTO 1 (dark bedroom). A neon digital clock reads 2:47.", P(1, "It's"), E("digital", "2:47", text="2:47", c="y"), L("AM", "morning", "y", "br"), X("buzz", "It's"), X("tick", "2:47"))
S(2, "You lie in bed, a glowing phone in your hand; PHOTO 3 (rusty shovel) pops up as the video you're watching.",
  E("bedroom", "You're"), E("stick", "lying", pose="lying", x=900, y=640), E("phone", "phone"), L("2 INCHES", "two", "y", "tl"), E("icon", "watching", name="play", x=1450, y=360, c="m", anim="pulse"), P(3, "shovels", w=700, x=1450, y=360, round=True), L("SHOVEL RESTORATION", "restores", "c", "bottom", 54),
  X("pop", "You're"), X("ding", "phone"), X("pop", "shovels"))
S(3, "PHOTO 4 (alarm clock); a big countdown: 5 HOURS until work.", P(4, "You"), E("timer", "work", frm=5, to=5, c="y"), L("UNTIL WORK", "hours", "c", "bottom"), X("buzz", "work"), X("tick", "hours"))
S(4, "Your head in profile with a tiny 'I KNOW' sign.", E("head", "You"), E("sign", "know", text="I KNOW", c="c", x=1350, y=360, size=60), X("buzz", "know"))
S(5, "Close-up of a tired eye, half shut.", E("eye", "Your", lid=0.5), L("TIRED", "eyes", "y", "top"), X("pop", "eyes"))
S(6, "A thumb keeps scrolling a phone screen anyway.", E("phonebig", "But"), E("icon", "thumb", name="thumbsup", x=1250, y=640, c="m", anim="scroll"), X("whoosh", "thumb", 0.5), X("boing", "care"))
S(7, "A glowing thought bubble rises over you; moon in the window.", E("bedroom", "And"), E("stick", "And", pose="lying", x=900, y=640), E("icon", "thought", name="thought", x=1250, y=300, c="c", anim="float"), L("AFTER MIDNIGHT", "midnight", "m", "top", 56),
  X("pop", "thought"), X("buzz", "midnight"))
S(8, "The thought bubble fills with a giant neon 'NO SLEEP?' sign.", E("sign", "What", text="NEVER SLEEP?", c="m", size=110), X("buzz", "What"), X("sparkle", "again", 0.4))
S(9, "A clock spins fast.", E("clock", "Think", mode="fast"), L("THINK OF THE TIME", "time", "y", "bottom", 56), X("tick", "Think"), X("whoosh", "time", 0.4))
S(10, "Bar chart: 8 free hours light up one by one.", E("bars", "Every", bars=[{"label": "WORK", "value": 8}, {"label": "LIFE", "value": 8}, {"label": "SLEEP", "value": 8, "valueLabel": "FREE!"}], max=8, hi=2), L("+8 HOURS", "eight", "y", "top"),
  X("pop", "Every"), X("ding", "eight"))
S(11, "Two of you side by side: 'LIFE 2.0'.", E("stick", "A", pose="armsup", x=720), E("stick", "second", pose="armsup", x=1200), L("LIFE 2.0", "second", "m", "top", 90), X("sparkle", "second"))
S(12, "You sit up, put the phone down, and decide.", E("bedroom", "You"), E("stick", "sit", pose="sit", x=900, y=700), L("DECISION", "decision", "y", "top"), X("click", "phone"), X("pop", "sit"), X("buzz", "decision"))
S(13, "A big switch flips: SLEEP → OFF.", E("switch", "Starting", y=830), E("big", "done", text="SLEEP: OFF", c="m", size=130), X("click", "Starting"), X("freeze", "done", 0.5))

# ---------------- host + quiz ----------------
S(14, "Everything freezes; the HOST appears and waves.", E("freeze", "Well"), E("host", "hello", x=960, y=800, s=0.9), X("buzz", "hello"))
S(15, "Host claps slowly; neon sign 'BOLD MOVE'.", E("host", "Bold"), E("sign", "Bold", text="BOLD MOVE", c="y", size=100), X("buzz", "Bold"))
S(16, "Host stands next to a big neon '?' quiz board.", E("host", "Before"), E("icon", "know", name="qmark", x=1100, y=480, c="y", s=1.2, anim="pulse"), L("QUICK QUIZ", "quit", "m", "top"), X("pop", "know"), X("buzz", "quit"))
S(17, "Three question marks light up.", E("qmarks", "Three"), X("pop", "Three"), X("pop", "questions"))
S(18, "TRUE / FALSE signs.", E("tf", "True", show="both"), X("buzz", "True"), X("buzz", "false"))
S(19, "Quiz card #1 with a countdown ring.", E("big", "Number", text="#1", c="y"), E("ring", "one", secs=3, x=1500, y=540, r=110), E("host", "Number"), X("buzz", "Number"))
S(20, "PHOTO 7 (calendar); weekdays drain, the weekend bar shoots up.", P(7, "If"), E("bars", "week", bars=[{"label": "MON", "value": 5}, {"label": "TUE", "value": 5}, {"label": "WED", "value": 5}, {"label": "SAT", "value": 10}], max=10, hi=3, gap=200),
  X("pop", "week"), X("whoosh", "weekend"))
S(21, "Huge FALSE with a cross.", E("tf", "False", show="false", big=True), X("wrong", "False"))
S(22, "'2019 STUDY': five-hour nights, then sleeping in.", L("2019 STUDY", "2019", "y", "top"), E("stopwatch", "five", n="5H"), E("stick", "weekend", pose="lying", x=1500, y=760, s=0.8), X("buzz", "2019"), X("tick", "five"), X("pop", "weekend"))
S(23, "A body outline with a glowing 'metabolism' gear that stays broken.", E("stick", "The", pose="stand"), E("icon", "metabolism", name="gear", x=960, y=520, c="m", anim="wobble", s=0.5), L("METABOLISM", "metabolism", "y", "top"),
  X("pop", "The"), X("wrong", "fix", 0.5))
S(24, "An arrow tilts downward: 'WORSE'.", E("big", "Some", text="WORSE", c="m", size=150), E("icon", "worse", name="downarrow", x=1450, y=560, c="m"), X("boing", "worse"))
S(25, "Quiz card #2.", E("big", "Number", text="#2", c="y"), E("ring", "two", secs=3, x=1500, y=540, r=110), E("host", "Number"), X("buzz", "Number"))
S(26, "PHOTO 6 (coffee cup) with a neon 'SLEEP' label crossed out.", P(6, "Coffee"), L("= SLEEP?", "replaces", "y", "top", 80), X("clink", "Coffee"), X("buzz", "replaces"))
S(27, "Huge FALSE.", E("tf", "False", show="false", big=True), X("wrong", "False"))
S(28, "A neon battery icon that does NOT refill.", E("icon", "Coffee", name="coffee", x=640, y=560, c="c"), E("icon", "refill", name="battery", x=1300, y=560, c="m", anim="pulse"), L("NO REFILL", "refill", "m", "top"),
  X("clink", "Coffee"), X("wrong", "refill", 0.4))
S(29, "A blinking warning light gets a strip of tape stuck over it.", E("icon", "It", name="warning", x=960, y=520, c="m", anim="pulse", s=1.3), E("icon", "tape", name="tape", x=960, y=520, c="y", s=1.3), X("pop", "tape"), X("boing", "light", 0.4))
S(30, "Host winks: 'MORE SOON'.", E("host", "More", x=960, y=800, s=0.9), L("MORE SOON", "second", "y", "top"), X("buzz", "second"))
S(31, "Quiz card #3 (the planted twist), glowing magenta.", E("big", "Number", text="#3", c="m"), E("ring", "three", secs=3, x=1500, y=540, r=110), E("host", "Number"), X("buzz", "Number"))
S(32, "Your head on a pillow with a big '?'.", E("head", "You"), E("icon", "asleep", name="qmark", x=1250, y=360, c="m", anim="pulse"), L("ALWAYS?", "always", "y", "top"), X("pop", "always"), X("buzz", "asleep"))
S(33, "TRUE / FALSE signs flicker, undecided.", E("tf", "True", show="both"), X("buzz", "True"), X("buzz", "false"))
S(34, "The host holds the question card close.", E("host", "Hold", x=960, y=800, s=0.9), E("icon", "Hold", name="star", x=1150, y=560, c="m", s=0.4, anim="pulse"), X("pop", "Hold"))
S(35, "A looping arrow points to 'THE END'.", E("looparrow", "It's"), L("MOST IMPORTANT", "important", "m", "top", 60), L("THE END", "end", "y", "right"), X("buzz", "important"), X("whoosh", "coming"))

# ---------------- science ----------------
S(36, "A big neon '?' over a sleeping stickman.", E("stick", "So", pose="lying", x=960, y=760), E("icon", "sleep", name="zzz", x=1180, y=520, c="y", anim="float"), L("WHY SLEEP?", "why", "y", "top"), X("pop", "So"), X("buzz", "why"))
S(37, "Neon sign 'SHORT VERSION'.", E("sign", "short", text="SHORT VERSION", c="c", size=90), X("buzz", "short"))
S(38, "PHOTO 8 (brain scan) → then PHOTO 5 (hourglass); sand pours as 'ADENOSINE' builds.",
  P(8, "Every"), E("icon", "brain", name="brain", x=520, y=540, c="m", anim="pulse"), E("icon", "energy", name="bolt", x=1500, y=300, c="y", anim="pulse", s=0.6), P(5, "adenosine"), L("ADENOSINE", "adenosine", "m", "top"), E("hourglass", "sand"),
  X("buzz", "Every"), X("sparkle", "energy", 0.4), X("buzz", "adenosine"), X("whoosh", "sand", 0.4))
S(39, "A bar of 'sleep pressure' fills higher and higher.", E("bars", "The", bars=[{"label": "8 AM", "value": 2}, {"label": "4 PM", "value": 6}, {"label": "2 AM", "value": 10}], max=10, hi=2), L("HEAVIER", "heavier", "m", "top"), X("pop", "sand"), X("thump", "heavier", 0.5))
S(40, "You sag under fog; the sand pile speaks with a neon speech bubble.", E("stick", "That", pose="pant"), E("fog", "foggy"), E("sign", "sand", text="ZZZ...", c="y", x=1400, y=360, size=70), X("pop", "That"), X("buzz", "sand"))
S(41, "Caffeine 'blockers' sit in the landing spots so the sand can't land.", E("receptors", "Coffee"), L("CAFFEINE", "Coffee", "c", "tl"), L("ADENOSINE", "adenosine", "m", "tr"), X("pop", "sitting"), X("clink", "spots", 0.4))
S(42, "The sand is still piling up behind the blockers.", E("hourglass", "But"), L("STILL THERE", "still", "y", "top"), X("whoosh", "sand", 0.4))
S(43, "Blockers fall away; all the sand crashes down at once.", E("receptors", "When", crash="lands"), L("CRASH", "once", "m", "top", 90), X("whoosh", "wears"), X("thump", "lands"))
S(44, "A neon mop and bucket: the 'CLEANING CREW' sign.", E("sign", "cleaning", text="CLEANING CREW", c="c", size=90), E("stick", "Sleep", pose="lying", x=960, y=860, s=0.7), X("buzz", "cleaning"))
S(45, "PHOTO 8 (brain scan) with neon gaps widening 60% and fluid flowing through (in mice).",
  P(8, "In"), L("IN MICE", "mice", "c", "tl"), E("gaps", "spaces"), L("+60%", "sixty", "y", "top", 90), E("flow", "fluid"),
  X("pop", "mice"), X("buzz", "sixty"), X("whoosh", "fluid"), X("sparkle", "waste", 0.4))
S(46, "Awake: the trash piles stay put.", E("icon", "Stay", name="trash", x=960, y=560, c="m", s=1.3), L("STAYS", "stays", "m", "top"), X("thump", "stays", 0.5))
S(47, "PHOTO 9 (library shelves); memory cards float in; a neon 'SAVING' label.", P(9, "And"), E("cards", "memories"), L("SAVING...", "saved", "y", "top"), X("ding", "saved"))
S(48, "Memories as glowing cards get filed into a neon cabinet.", E("icon", "While", name="cabinet", x=1300, y=560, c="c", s=1.1), E("cards", "replays"), X("whoosh", "replays", 0.5), X("pop", "files"), X("click", "later"))
S(49, "The cabinet door stays shut; cards scatter.", E("icon", "Skip", name="cabinet", x=960, y=560, c="c", s=1.1), E("cross", "never", s=0.8), X("wrong", "never", 0.5))
S(50, "A paper cup leaks memory drops.", E("icon", "Whatever", name="cup", x=960, y=500, c="c", s=1.2), E("drips", "leak"), L("LEAKING", "leak", "m", "top"), X("bubble", "leak"))

# ---------------- like reminder ----------------
S(51, "The host stretches like an athlete: 'REFLEX TEST'.", E("host", "Before", x=700, y=800, s=0.9), E("sign", "reflex", text="REFLEX TEST", c="y", x=1350, y=330, size=90), X("buzz", "reflex"))
S(52, "A giant neon thumbs-up appears at the bottom, hidden.", E("icon", "thumbs-up", name="thumbsup", x=960, y=700, c="c", s=1.4, anim="pulse"), E("host", "Somewhere"), X("pop", "thumbs-up"))
S(53, "PHOTO 1 (dark bedroom) again; the clock reads 2:47 while the thumbs-up glows.", P(1, "If"), E("digital", "2:47", text="2:47", c="y"), E("icon", "brain", name="thumbsup", x=1500, y=640, c="c", s=0.8, anim="pulse"),
  X("tick", "2:47"), X("sparkle", "better", 0.4))
S(54, "The host taps the thumbs-up; it flashes magenta.", E("host", "Tap", x=760, y=800, s=0.9), E("icon", "Tap", name="thumbsup", x=1150, y=620, c="m", s=1.4), E("flash", "it"), X("click", "Tap"), X("ding", "it"))
S(55, "Neon sign 'LAST GOOD DECISION'.", E("sign", "last", text="LAST GOOD DECISION", c="m", size=80), X("buzz", "last"))

# ---------------- hour by hour ----------------
S(56, "A neon timeline appears: 17H → 24H → 48H → DAY 11.", E("timeline", "watch", points=[{"label": "17H"}, {"label": "24H"}, {"label": "48H"}, {"label": "DAY 11"}]), X("whoosh", "watch"))
S(57, "The stopwatch starts.", E("stopwatch", "Hour", n="0H"), X("tick", "Hour"), X("tick", "hour#2"))
S(58, "Stopwatch: 17H.", E("stopwatch", "Hour", n="17H"), X("tick", "Hour"), X("buzz", "seventeen"))
S(59, "Evening window, sunset; you standing.", E("bedroom", "It's", evening=True), E("stick", "evening", pose="stand", x=700), X("pop", "evening"))
S(60, "You give a thumbs-up, smiling.", E("stick", "You", pose="talk"), L("FINE", "fine", "y", "top", 90), X("boing", "fine"))
S(61, "The 'FINE' sign shatters into 'NOT FINE'.", E("big", "not", text="NOT FINE", c="m", size=150), X("crack", "not", 0.5), X("buzz", "fine"))
S(62, "Speedometer of impairment climbs to 0.05 BAC (CDC).", E("speedometer", "According", max=0.1, value=0.05, unit="BAC", x=960, y=640), L("CDC", "CDC", "c", "tl"), L("17 HOURS", "seventeen", "y", "tr"), L("= 0.05", "point", "m", "bottom", 72), E("icon", "alcohol", name="glass", x=1520, y=600, c="y", s=0.7),
  X("buzz", "CDC"), X("tick", "seventeen"), X("ding", "point"))
S(63, "PHOTO 12 (beer glass) crossed out: zero drinks.", P(12, "You"), E("cross", "single", s=0.9), L("0 DRINKS", "drink", "y", "top"), X("wrong", "single", 0.5), X("buzz", "drink"))
S(64, "Stopwatch: 20H.", E("stopwatch", "Hour", n="20H"), X("tick", "Hour"))
S(65, "PHOTO 10 (laptop at night); the same line repeats 4 times.", P(10, "You"), E("repeat", "same", text="SAME SENTENCE", n=4), X("pop", "same"), X("pop", "four"))
S(66, "Words scramble.", E("scramble", "It", text="MAKES NO SENSE"), X("boing", "sense"))
S(67, "An email icon.", E("icon", "email", name="envelope", x=960, y=540, c="c", s=1.4), X("ding", "email"))
S(68, "The sender: YOU.", E("icon", "You", name="envelope", x=760, y=540, c="c", s=1.0), L("FROM: YOU", "wrote", "m", "right", 70), X("boing", "wrote"))
S(69, "Stopwatch: 24H.", E("stopwatch", "Hour", n="24H"), X("tick", "Hour"))
S(70, "Earth spins once: ONE FULL DAY.", E("earth", "One"), L("1 FULL DAY", "day", "y", "top"), X("whoosh", "day", 0.5))
S(71, "Speedometer jumps to 0.10.", E("speedometer", "Now", max=0.1, frm=0.05, value=0.1, unit="BAC", x=960, y=640), L("= 0.10", "point", "m", "bottom", 72), X("ding", "point"), X("buzz", "zero"))
S(72, "PHOTO 11 (highway at night); legal limit line 0.08 crossed.", P(11, "That's"), L("LIMIT 0.08", "legal", "y", "top"), E("bars", "above", bars=[{"label": "LIMIT", "value": 8, "valueLabel": "0.08"}, {"label": "YOU", "value": 10, "valueLabel": "0.10"}], max=10, hi=1, x=1450, y=860, h=360),
  X("buzz", "legal"), X("pop", "above"), X("horn", "driving", 0.3))
S(73, "Neon sign: 'DRUNK ON NOTHING'.", E("sign", "legally", text="DRUNK ON NOTHING", c="m", size=90), X("buzz", "legally"), X("boing", "nothing"))
S(74, "Office: coworkers (stickmen) glance at you.", E("crowd", "Your"), L("JUST QUIET?", "quiet", "y", "top"), X("pop", "coworkers"))
S(75, "A loading spinner over your head.", E("stick", "You're", pose="stand"), E("spinner", "loading", x=960, y=300), L("LOADING...", "loading", "c", "bottom"), X("click", "loading"))
S(76, "Stopwatch: 36H.", E("stopwatch", "Hour", n="36H"), X("tick", "Hour"))
S(77, "Your mood as a wobbling meter.", E("speedometer", "mood", max=100, value=85, unit="MOOD", x=960, y=640), L("WOBBLE", "wobble", "m", "top"), X("boing", "wobble"))
S(78, "A tiny crumb becomes HUGE.", E("grow", "Small"), L("HUGE", "huge", "m", "top", 100), X("zoom", "huge"))
S(79, "A chomping mouth; your face turns magenta.", E("icon", "Someone", name="mouth", x=640, y=540, c="c", anim="chew"), E("stick", "personal", pose="armsup", x=1300, face="shock"), L("PERSONAL", "personal", "m", "top"),
  X("pop", "chews"), X("boing", "personal"))
S(80, "Stopwatch: 48H.", E("stopwatch", "Hour", n="48H"), X("tick", "Hour"))
S(81, "TWO DAYS sign.", E("big", "Two", text="2 DAYS", c="y", size=170), X("buzz", "Two"))
S(82, "The whole scene starts to bend.", E("bedroom", "The"), E("bend", "bend"), X("zoom", "bend"))
S(83, "Edges shimmer.", E("stick", "Edges", pose="stand"), E("sparks", "shimmer"), X("sparkle", "shimmer", 0.4))
S(84, "The floor line tilts; you lean.", E("tilt", "floor"), E("stick", "floor", pose="push", x=960), X("whoosh", "tilt", 0.4))
S(85, "A clock jumps ahead an hour.", E("clock", "Time", mode="jump", jumpAt="later"), L("+1 HOUR?", "later", "m", "top"), X("tick", "check"), X("freeze", "later", 0.5))
S(86, "A timeline of the stages arrives 'on schedule' for everyone.",
  E("icon", "decades", name="calendar", x=1780, y=190, c="y", s=0.6), E("timeline", "Scientists", points=[{"label": "24H", "at": "reviewed"}, {"label": "48H", "at": "experiments"}, {"label": "72H", "at": "schedule"}], y=330), L("ON SCHEDULE", "schedule", "y", "top"), E("crowd", "everyone"),
  X("buzz", "Scientists"), X("pop", "experiments"), X("ding", "schedule"), X("pop", "everyone"))

# ---------------- day 3, 4, 11 ----------------
S(87, "Stopwatch: DAY 3.", E("stopwatch", "Day", n="D3"), X("tick", "Day"))
S(88, "Your eye opens wide.", E("eye", "Now", pupil="wide"), X("pop", "see"))
S(89, "PHOTO 13 (dark hallway); neon patterns crawl on the walls.", P(13, "Patterns"), E("crawl", "crawl"), X("whoosh", "crawl", 0.4))
S(90, "A shadow figure slides past.", E("shadow", "Shadows"), X("whoosh", "move", 0.5))
S(91, "A speech bubble says 'YOU...' in an empty room.", E("bedroom", "You"), E("sign", "name", text="...YOU?", c="m", x=980, y=420, size=80), X("buzz", "name"))
S(92, "Your eyes open, and dream clouds drift out of them.", E("head", "Your"), E("icon", "desperate", name="zzz", x=1350, y=620, c="y", anim="float"), E("icon", "dreaming", name="thought", x=1300, y=320, c="m", anim="float"), L("DREAMING AWAKE", "eyes", "m", "bottom", 60), X("sparkle", "dreaming"), X("pop", "open"))
S(93, "Stopwatch: DAY 4.", E("stopwatch", "Day", n="D4"), X("tick", "Day"))
S(94, "'1964' sign; a 17-year-old at a science fair table.", L("1964", "1964", "y", "tl", 90), E("stick", "Randy", pose="talk", x=760), L("RANDY GARDNER", "Gardner", "c", "tr"), E("icon", "science", name="atom", x=1350, y=540, c="c", anim="spin"),
  X("buzz", "1964"), X("pop", "seventeen-year-old"), X("pop", "Randy"), X("pop", "science"))
S(95, "PHOTO 15 (american football); Randy in a neon football helmet.", P(15, "On"), E("stick", "convinced", pose="armsup", x=700, y=760), L("PRO FOOTBALL?", "football", "m", "top"), X("buzz", "convinced"), X("boing", "football"))
S(96, "A scale reads 130 LB, very skinny Randy.", E("stick", "He", pose="stand", x=760), E("scale", "hundred", value="130 LB"), X("ding", "hundred"))
S(97, "Friends laughing (stickmen with 'HA HA' signs).", E("crowd", "His"), E("sign", "hilarious", text="HA HA HA", c="y", size=90, y=300), X("boing", "hilarious"))
S(98, "Stopwatch: DAY 11.", E("stopwatch", "Day", n="D11"), X("tick", "Day"))
S(99, "Randy walking on.", E("stick", "Randy", pose="walk", x=500, anim="walk"), X("pop", "kept"))
S(100, "Big counter: 11 DAYS 24 MIN.", E("big", "Eleven", text="11 DAYS", c="y", size=170), L("+24 MIN", "twenty-four", "c", "bottom", 70), X("buzz", "Eleven"), X("tick", "minutes"))
S(101, "Counter: 264 HOURS.", E("big", "Two", text="264 HOURS", c="m", size=160), X("ding", "Two"))
S(102, "PHOTO 14 (pinball machine); 'RANDY WINS'.", P(14, "On"), E("icon", "beat", name="pinball", x=760, y=600, c="c", anim="shake"), L("DAY 10", "ten", "y", "tl"), E("sign", "pinball", text="RANDY WINS", c="y", size=80, x=1300, y=400), X("buzz", "ten"), X("ding", "pinball"))
S(103, "Randy asleep: 14 HOURS of Zzz.", E("stick", "slept", pose="lying", x=960, y=760), E("icon", "slept", name="zzz", x=1200, y=520, c="y", anim="float"), L("14 HOURS", "fourteen", "y", "top"), X("pop", "slept"), X("ding", "fourteen"))
S(104, "A record trophy with a neon 'CLOSED' sign hung on it.",
  E("icon", "record", name="trophy", x=760, y=540, c="y", anim="pulse"), L("GUINNESS", "Guinness", "c", "tl"), E("sign", "stopped", text="NO MORE ATTEMPTS", c="m", size=70, x=1300, y=600), L("DANGEROUS", "dangerous", "m", "top"),
  X("sparkle", "record"), X("buzz", "dangerous"), X("buzz", "stopped"))

# ---------------- what it feels like ----------------
S(105, "The host steps in with a '?'.", E("host", "So", x=960, y=800, s=0.9), L("FEELS LIKE?", "feel", "y", "top"), X("buzz", "feel"))
S(106, "A big 'DRAMATIC' sign crossed out.", E("sign", "Not", text="DRAMATIC", c="c", size=100), E("cross", "dramatic", s=0.8), X("wrong", "dramatic", 0.5))
S(107, "HEAVY: you sink.", E("stick", "Heavy", pose="pant"), L("HEAVY", "Heavy", "m", "top", 110), X("thump", "Heavy"))
S(108, "You wade through glowing water; a second faint you trails behind.", E("water", "walking"), E("stick", "walking", pose="walk", x=820, anim="walk"), L("NOT YOUR BODY", "someone", "y", "top", 60), X("whoosh", "water", 0.4), X("pop", "someone"))
S(109, "Words slide off a page.", E("slide", "Words", text="WORDS"), X("whoosh", "slide", 0.5))
S(110, "A door; you, then a blank room.", E("icon", "You", name="door", x=760, y=540, c="c", s=1.2), E("stick", "walked", pose="shrug", x=1250), L("WHY AM I HERE?", "forget", "y", "top", 60), E("dark", "room", level=0.6),
  X("pop", "walked"), X("powerdown", "room", 0.4), X("boing", "forget#2", 0.4))
S(111, "The whole screen JUMPS: a skipped frame.", E("stick", "Every", pose="stand"), E("glitch", "jumps"), L("SKIPPED FRAME", "skipped", "m", "top"), X("click", "jumps"), X("buzz", "skipped"))
S(112, "The host taps his head: 'REMEMBER THIS'.", E("host", "Remember", x=960, y=800, s=0.9), L("REMEMBER THIS", "Remember", "y", "top"), X("ding", "Remember"))
S(113, "Neon sign: 'NOT A GLITCH'.", E("sign", "glitch", text="NOT A GLITCH", c="m", size=100), X("buzz", "glitch"))

# ---------------- zoom out ----------------
S(114, "How far? A road vanishing into the distance.", E("road", "far"), L("HOW FAR?", "far", "y", "top"), X("whoosh", "push", 0.4))
S(115, "PHOTO 16 (lab rat); '1980s · UNIVERSITY OF CHICAGO'; a flask, then a rat.", P(16, "In"), E("icon", "researchers", name="flask", x=640, y=560, c="c", anim="float"), E("icon", "rats", name="rat", x=1300, y=620, c="m", anim="float"), L("1980s", "1980s", "y", "tl"), L("U. OF CHICAGO", "Chicago", "c", "tr"), L("KEPT AWAKE", "awake", "m", "bottom"),
  X("buzz", "1980s"), X("pop", "Chicago"), X("buzz", "awake"))
S(116, "A calendar timeline 2–3 weeks; rats' hearts flatline; '?' over every organ.",
  E("timeline", "Within", points=[{"label": "WEEK 1"}, {"label": "WEEK 2", "at": "two"}, {"label": "WEEK 3", "at": "three"}], y=760), E("heart", "died", x=960, y=380, s=0.6), E("icon", "organ", name="qmark", x=1350, y=360, c="y", s=0.6),
  X("tick", "two"), X("thump", "died", 0.5), X("buzz", "organ"))
S(117, "A big human vs small rat silhouette; a lab door sign 'NO HUMANS'.", E("stick", "Humans", pose="stand", x=700), E("icon", "slower", name="rat", x=1150, y=820, c="c", s=0.6, anim="float"), E("sign", "experiment", text="NOT ON PEOPLE", c="m", size=70, x=1300, y=360),
  X("pop", "Humans"), X("buzz", "experiment"))
S(118, "Host nods: 'GOOD'.", E("host", "And", x=960, y=800, s=0.9), E("icon", "good", name="check", x=1250, y=560, c="c", anim="pulse"), X("ding", "good"))
S(119, "Neon sign: 'REAL LIFE'.", E("sign", "isn't", text="NOT A WHAT-IF", c="y", size=90), X("buzz", "isn't"))
S(120, "PHOTO 17 (US city at night); 3 stickmen, 1 glows magenta: 1 IN 3.", P(17, "According"), L("CDC", "CDC", "c", "tl"), E("threes", "one"), L("1 IN 3 ADULTS", "three", "y", "top"),
  X("buzz", "CDC"), X("pop", "one"), X("ding", "three"))
S(121, "'11 DAYS' crossed out.", E("big", "Not", text="11 DAYS", c="y", size=150), E("cross", "eleven", s=0.9), X("wrong", "eleven", 0.4))
S(122, "Short sleep bars night after night.", E("bars", "Just", bars=[{"label": "MON", "value": 6}, {"label": "TUE", "value": 6}, {"label": "WED", "value": 6}, {"label": "THU", "value": 6}], max=8, gap=200), L("A LITTLE LESS", "less", "y", "top"),
  X("pop", "less"), X("pop", "night"))
S(123, "A crowd of stickmen, each with a tiny '17H' over their head, all giving thumbs-ups.",
  E("crowd", "Which"), L("MILLIONS", "millions", "y", "top"), E("tags", "seventeen", text="17H"), E("icon", "every", name="calendar", x=1650, y=320, c="y", s=0.5, anim="float"), L("'I FEEL FINE'", "fine", "m", "bottom", 60),
  X("pop", "millions"), X("pop", "walking", 0.4), X("buzz", "seventeen"), X("boing", "fine"))

# ---------------- twist ----------------
S(124, "The planted '#3' card returns, glowing.", E("big", "question", text="#3", c="m", size=200), E("host", "So"), X("buzz", "question"))
S(125, "Your head with the '?' again.", E("head", "Do"), E("icon", "know", name="qmark", x=1250, y=360, c="m", anim="pulse"), X("pop", "know"))
S(126, "Drumroll: 'THE ANSWER'.", E("big", "answer", text="THE ANSWER", c="y", size=130), X("thump", "answer", 0.4))
S(127, "Huge magenta 'NO'.", E("flash", "No"), E("big", "No", text="NO", c="m", size=260), X("buzz", "No"), X("freeze", "No", 0.5))
S(128, "The brain icon pushes past a 'PERMISSION' gate.", E("icon", "brain", name="brain", x=760, y=540, c="m", anim="pulse"), E("sign", "permission", text="PERMISSION?", c="y", size=70, x=1300, y=400), X("pop", "brain"), X("crack", "permission", 0.4))
S(129, "'MICROSLEEP' in neon with tiny Zzz.", E("big", "microsleeps", text="MICROSLEEP", c="m", size=140), E("icon", "naps", name="zzz", x=1550, y=330, c="y", anim="float"), X("buzz", "microsleeps"), X("sparkle", "naps", 0.4))
S(130, "A ring counts a few seconds.", E("ring", "few", secs=3, x=960, y=540), X("tick", "seconds"))
S(131, "The ring stretches to 15.", E("ring", "Sometimes", secs=15, x=960, y=540), L("UP TO 15 S", "fifteen", "y", "top"), X("ding", "fifteen"))
S(132, "A wide-open eye, but its pupil is a tiny 'Z'.", E("eye", "Your", s=1.0), E("icon", "open", name="zzz", x=960, y=520, c="m", s=0.6), X("pop", "open"))
S(133, "You stand looking totally normal.", E("stick", "You", pose="stand"), L("LOOKS AWAKE", "awake", "y", "top"), X("pop", "awake"))
S(134, "A '?' over your head: no memory of it.", E("stick", "And", pose="shrug"), E("icon", "idea", name="qmark", x=960, y=230, c="y", s=0.6), L("NO IDEA", "idea", "m", "top"), X("pop", "people"), X("boing", "idea"))
S(135, "Replay of the skipped-frame glitch.", E("stick", "Those", pose="stand"), E("glitch", "skipped"), L("SKIPPED FRAMES?", "skipped", "y", "top"), X("click", "skipped"))
S(136, "The glitch frames turn into tiny Zzz: 'NAPS'.", E("big", "naps", text="NAPS", c="m", size=200), E("icon", "naps", name="zzz", x=1450, y=330, c="y", anim="float"), X("sparkle", "naps"), X("buzz", "naps"))
S(137, "'SLEEP: OFF' switch flips back to ON on its own.", E("switch", "So", y=830), E("big", "sleeping", text="SLEEP: ON", c="c", size=130), X("click", "stopped"))
S(138, "Your brain with a finger over its lips: 'SHHH'.", E("icon", "brain", name="brain", x=960, y=520, c="m", anim="pulse"), L("SHHH", "telling", "y", "top", 100), X("pop", "brain"))
S(139, "The brain tiptoes behind you, sneaking Zzz.", E("stick", "It's", pose="stand", x=700), E("icon", "sneaking", name="brain", x=1250, y=520, c="m", s=0.6, anim="float"), E("icon", "sleep", name="zzz", x=1400, y=330, c="y", anim="float"),
  L("SNEAKY", "knows", "m", "top"), X("pop", "sneaking"), X("sparkle", "knows", 0.4))
S(140, "Neon sign: 'IT HAS TO'.", E("sign", "has", text="IT HAS TO", c="m", size=110), X("buzz", "has"), X("thump", "has", 0.4))

# ---------------- ending ----------------
S(141, "PHOTO 1 (dark bedroom) back.", P(1, "Back"), X("buzz", "bedroom"))
S(142, "Digital clock 2:47 again.", E("digital", "2:47", text="2:47", c="y"), L("AGAIN", "again", "m", "bottom"), X("tick", "2:47"))
S(143, "You lie asleep with the phone face down on your chest.", E("bedroom", "Your"), E("stick", "phone", pose="lying", x=900, y=640), E("phone", "face"), L("1 HOUR", "hour", "y", "top"), X("pop", "face"), X("tick", "hour"))
S(144, "Big snoring Zzz.", E("stick", "You're", pose="lying", x=900, y=640), E("icon", "snoring", name="zzz", x=1150, y=420, c="y", s=1.4, anim="float"), X("boing", "snoring"))
S(145, "A tiny timer: 'NEW LIFE: 40 MIN'.", E("timer", "Your", frm=40, to=40, c="m"), L("NEW LIFE", "life", "y", "top"), L("MINUTES", "minutes", "c", "bottom"), X("ding", "forty"))
S(146, "Zzz floats up, then a single neon line draws across.", E("icon", "sleeping", name="zzz", x=1450, y=330, c="y", anim="float"), E("line", "line"), X("whoosh", "line", 0.5))
S(147, "'IMPOSSIBLE' sign, then the brain gives a thumbs-up.", E("big", "Impossible", text="IMPOSSIBLE", c="m", size=140), E("icon", "brain", name="brain", x=1550, y=760, c="m", s=0.5), X("buzz", "Impossible"), X("pop", "brain"))
S(148, "PHOTO 18 (sunrise window); you put the phone down.", P(18, "Tonight"), E("phone", "phone"), E("stick", "phone", pose="stand", x=760), L("EARLIER", "earlier", "y", "top"), X("click", "phone"), X("buzz", "earlier"))
S(149, "'7+ HOURS' with a moon.", E("big", "seven", text="7+ HOURS", c="y", size=170), L("ADULTS", "adults", "c", "bottom"), X("ding", "seven"))
S(150, "Night shift / day shift: a moon and sun clock in.", E("icon", "Not", name="moon", x=700, y=520, c="c", s=1.1, anim="float"), E("icon", "night", name="sun", x=1250, y=520, c="y", anim="spin"), L("NIGHT SHIFT", "night", "c", "bl"), L("DAY SHIFT", "day", "y", "br"),
  X("pop", "night"), X("sparkle", "alive", 0.4))
S(151, "PHOTO 3 (shovel) waves goodbye with a 'TOMORROW' sign.", P(3, "The", w=760, x=960, y=500, round=True), L("TOMORROW", "tomorrow", "y", "top"), X("pop", "shovel"))
S(152, "The cleaning crew waits at a door until your eyes close.", E("sign", "cleaning", text="CLEANING CREW", c="c", size=80, y=300), E("stick", "waiting", pose="stand", x=560, s=0.8, anim="float"), E("icon", "start", name="door", x=1450, y=640, c="c", s=0.8), E("eye", "close", lid=1.0, s=0.7, y=640), X("buzz", "cleaning"), X("powerdown", "close", 0.4))
S(153, "The host points to the subscribe button.", E("host", "And", x=600, y=800, s=0.9), E("icon", "naps", name="zzz", x=1300, y=250, c="y", anim="float"), E("subscribe", "next"), X("pop", "next"))
S(154, "Subscribe clicks; a tiny Zzz bounces off it.", E("subscribe", "Subscribe"), E("icon", "mid-microsleep", name="zzz", x=1650, y=360, c="y", anim="float"), X("click", "Subscribe"), X("sparkle", "mid-microsleep", 0.4))
S(155, "A trophy-like thumbs-up: 'EARNED'.", E("icon", "If", name="thumbsup", x=960, y=560, c="m", s=1.4, anim="pulse"), L("YOU EARNED IT", "earned", "y", "top"), X("ding", "earned"))
S(156, "Comments bubble: 'LONGEST AWAKE?'.", E("sign", "comments", text="LONGEST AWAKE?", c="c", size=90), E("icon", "confess", name="envelope", x=1550, y=780, c="y", s=0.7, anim="float"), X("pop", "comments"), X("buzz", "longest"))
S(157, "The host with a stack of comment cards.", E("host", "I'll", x=1550, y=800, s=0.9), E("cards", "read"), X("pop", "read"))
S(158, "Digital clock: 2:47 again.", E("digital", "2:47", text="2:47", c="y"), X("tick", "2:47"), X("boing", "morning"))
S(159, "You give a confident thumbs-up: 'WENT GREAT'.", E("stick", "And", pose="talk"), E("icon", "plan", name="thought", x=1280, y=330, c="c", anim="float"), L("WENT GREAT", "great", "y", "top"), X("pop", "asks"), X("boing", "great"))
S(160, "A skipped-frame glitch, then you're asleep, Zzz.", E("glitch", "You"), E("stick", "remember", pose="lying", x=960, y=760), E("icon", "remember", name="zzz", x=1200, y=520, c="y", anim="float"), X("click", "remember"), X("boing", "most"))

if __name__ == "__main__":
    build(__file__, "What If You Never Slept Again? (Hour by Hour)")
