# Making a picture pack for a new woman

A pack is one woman's pictures plus her `pack.json`. You draw them with the
image server, then share them as one zip.

## What to draw

In the game: Settings, Image generation, **Make pictures ahead of time**.
Tick her and choose **Her pictures, most likely first**. Her pictures are
listed in the order play shows them most, and **How many** picks how far down
to go. For a new woman on the 12-19 library:

| How many | Pictures |
|---|---|
| Up to 90% of what play shows | 307 |
| Up to 99% | 1,350 |
| Up to 99.9% | 1,866 |
| All of them | 7,833 |

At 7 seconds a picture (a fast card) the 90% list takes about 35 minutes. Each
choice shows its own time, measured on your card once a run has drawn a few.

You can stop at any point. Whatever is drawn is used, and what is drawn first
is what play shows most: her everyday pictures, then the acts play reaches
most often. (`core-set.tsv` beside this file is an older, fixed list of
pictures, not this order.)

## How the game picks a picture

For each moment the game asks for one exact picture of her. If the pack does
not have it:

1. Her own picture of the same kind of act that is nearest to the moment. It
   never shows more of her than the moment does, nor a touch further along (a
   hand on her breast for one on her shoulder). A moment where she is bared is
   shown bared, in another dress if need be, before it is shown dressed.
2. Her everyday picture.

It never shows another woman's picture in her place.

## Dresses

Her set draws each picture in three dresses: the three her own pictures show
most. A new woman has none, so it uses the three play shows most (her plain
work dress, the serving dress, lingerie), kept to her style if she has one.

Clothes of her own go in `pack.json` as `wife.items`. Each is cut on one of
the game's outfits (`base`) and drawn from its own `imageTags`, with
`halves: { top, skirt }` for what she has on with the skirt or the top off.
The pieces it is made of, which say what lifts and what comes off, are the
base's. To change them, list the game's garments
(`wayward.table('garments')`) in `garments`. For trousers or shorts, which
have no hem and are never drawn lifted:

```json
{ "id": "travel_clothes", "name": "travel clothes", "base": "modest",
  "imageTags": "white cropped peasant blouse, brown pants",
  "halves": { "top": "white cropped peasant blouse", "skirt": "brown pants" },
  "garments": ["crop_blouse", "trousers", "smallclothes"] }
```

An item that names a garment the game does not know, or two dresses, is
refused.

## Groups

Three or more men with her are drawn by count ("3boys"), not man by man, so one
picture serves any three men.

## Sharing and installing

Share is on her row in Settings, Image generation. It downloads her pictures
and `pack.json` as one zip, which unzips to a folder named for her. A player
puts that folder in `packs/` beside the game and adds it from the title
screen, **Image packs**.

You do not write `pack.json` yourself: the image server writes it in her
folder and keeps it current as pictures are drawn.

### What Share carries

One picture per moment: the newest one of her as she looks now. Her row says
how many that is and, when some are left out, why:

- **Drawn before her look changed.** Any change to her in the builder makes a
  new look, and pictures of the old one stay out. In **Pictures**, **Redo the pictures
  from her old look** draws them again as she looks now.
- **More takes of a picture it has.** A moment drawn more than once goes in
  once, as its newest take.
- **No longer in her folder.** The image server lists a picture whose file is
  gone.
- **Marked for a redo.** Pictures you marked to be drawn again.

Adding the pack says the same counts to whoever adds it.

If the image server lost its list of pictures (a crash, or her folder copied in
from another computer), start it once with `--find-pictures`. It finds the
pictures in the folder again by their file names, and Share carries them.

The game keeps an added pack in the browser's storage for the page. A private
window, or a shield or setting that blocks site data, stops that, and the
Image packs screen says so.
