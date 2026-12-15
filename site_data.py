"""Everything about this site that differs between the channels. build_index.py (the shared kit) reads it."""

C = {
    "name": "Matter Alive",
    "domain": "https://matteralive.com",
    "channel": "https://www.youtube.com/@MatterAlive",
    "tagline": "Physics and chemistry, drawn to life.",
    "one": "experiment", "anchor": "experiments",       # what a page is: "experiment" / "experiments" (#experiments on the home page)
    "logo": "logo.png", "wordmark": "logo-sketch.png",
    "hero": None,                                       # no hero drawing yet: a plain button
    "hero_note": "Pick an experiment: set it up piece by piece, press Run and watch the atoms and forces do it.",
    "search_hint": "Search: ice, magnet, light…",
    "list_name": "Physics and chemistry, drawn to life: interactive experiments",
    "home_title": "Physics and Chemistry Animated: See the Atoms and Forces at Work | Matter Alive",
    "home_desc": "Why does ice float? How does a magnet pull? Set up each experiment piece by piece, press Run and watch the atoms and forces behind it.",
    "og_title": "Matter Alive: physics and chemistry, drawn to life",
    "og_desc": "Set up an experiment, press Run and watch the atoms and forces at work, with narrated animated videos.",
}

# Filter groups, in the order the chips show (the nav shows the first three). Add a new group here and tag pages with it.
CATEGORIES = [("forces", "Forces"), ("heat", "Heat"), ("light", "Light & sound"), ("electricity", "Electricity"),
              ("chemistry", "Chemistry"), ("other", "Other")]
CATEGORY = {
}

# YouTube publish time (GMT+6, the channel's Studio time): "<video ID>": "YYYY-MM-DDTHH:MM".
RELEASES = {
}
