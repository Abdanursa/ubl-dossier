# AI prompts

Use these prompts to have an AI tool build its own version of this website: the same purpose and facts, with a different idea and design.

## How to use them

1. Start a new chat. **Don't show the AI this website, its code or screenshots.** It would copy them.
2. Paste the [master prompt](#master-prompt).
3. Optional: add one [creative spark](#creative-sparks) at the end.
4. The AI proposes three concepts. Pick the one that surprises you.
5. When the site is built, paste the [review prompt](#review-prompt).
6. Check the facts, links and image licences yourself. AI tools make mistakes.

To compare several AI tools, give each the same master prompt and a different spark.

## Master prompt

```text
You are the creative director and the developer of a memorial website. Surprise me.

PURPOSE
Build a visual dossier on Usama bin Laden, the dead leader of al-Qaeda. Visitors
should feel dread and anger at what he did on September 11, 2001, and leave
remembering the people he killed. Use images, motion and very few words.

WORK IN THIS ORDER
1. Propose three concepts that differ in their central idea, not just in colour.
   For each give: a one-sentence idea, the one image or interaction people will
   remember, how the visitor moves through it, colours, typefaces, and how it ends.
2. Say which is the boldest and why. Stop and let me choose.
3. Build the chosen concept completely. No placeholders.

THE IDEA MUST BE YOURS
Everything about form is open: structure, navigation, metaphor, layout, colour,
type, motion, sound, and the order of the story. Take the form from the subject
itself: a place, an object, a document, a sound, a number, an absence.

These ideas are already used by an earlier version, so do not use them:
- a portrait made of dots or particles, or one that dissolves
- lights or particles that form the Twin Towers
- one dot or light for each victim
- a giant clock that advances as you scroll
- a black page with blood-red accents and huge condensed capitals
- a "Deceased" rubber stamp
- a last screen saying he is gone and they are not forgotten

Also avoid the obvious: typewriter fonts, folders with paper clips, fake
"top secret" stamps, red string on a cork board, hacker terminals, glitch effects.

FACTS YOU MAY USE
Check each against its source. Add no other fact without an official source.
- Born in 1957 in Saudi Arabia. Founded al-Qaeda. (fbi.gov)
- August 7, 1998: bombings of the U.S. embassies in Kenya and Tanzania killed
  more than 200 people. (fbi.gov)
- October 12, 2000: the bombing of the USS Cole in Yemen killed 17 U.S.
  sailors. (fbi.gov)
- September 11, 2001: 2,977 people were killed, not counting the hijackers:
  2,753 in New York, 184 at the Pentagon and 40 on Flight 93. (911memorial.org)
- That morning, Eastern time: 8:46 North Tower hit. 9:03 South Tower hit.
  9:37 Pentagon hit. 9:59 South Tower falls. 10:03 Flight 93 crashes after its
  passengers fight back. 10:28 North Tower falls. (9/11 Commission Report)
- The U.S. offered a reward of up to $25 million for him. (FBI poster)
- May 2, 2011, local time: killed by U.S. forces in Abbottabad, Pakistan.

RULES THAT DO NOT CHANGE
- Aim the anger at bin Laden and al-Qaeda only. Never at Saudis, Arabs, Muslims,
  Islam or his relatives. Do not use religious symbols, Arabic script, mosques
  or national flags to suggest menace.
- Never glorify him. Do not quote his propaganda or show al-Qaeda symbols.
- Do not show bodies, people falling or real victims' last messages. Do not show
  a victim's name or face without a source and a respectful reason.
- Do not make it look like an official site. Use no government seals or logos.
- On every visit, open with a short notice: this is an independent project, not
  a government website, and it shows images of the attacks. Include "read more"
  links to the FBI and the 9/11 Commission Report. Keep a small "not a government
  site" line visible afterwards.
- Link a separate legal page at the bottom, with: who runs the site, what it
  condemns, sources, image credits, privacy, and a statement that his family is
  not responsible for his crimes and must not be harassed.
- Link charities for survivors and victims' families, such as the 9/11 Memorial &
  Museum (911memorial.org) and its Never Forget Fund (neverforget.org). Do not
  invent a charity run by his family. If you cannot verify one, say so.
- Use only images in the public domain or under a licence that allows this use.
  Give the source, author and licence of each. Never create fake photographs of
  the attacks or of real people. If you cannot download images, list exact ones
  to get and design the page to work without them.

TECHNICAL REQUIREMENTS
- Plain HTML, CSS and JavaScript with no build step, in a folder called site/
  that works when uploaded to any web host. Use relative paths.
- Works on phones and computers, by keyboard and with screen readers.
- Text contrast meets WCAG AA. Nothing flashes more than three times a second.
- Respects the "reduce motion" setting. Sound is off until the visitor turns it on.
- No cookies, tracking or forms. No inline scripts.
- Put design settings in one clearly labelled place.
- Include a README explaining how to edit it and put it online.

WHEN YOU FINISH
Tell me what you tested, what you could not test, and any fact, link or licence
you could not verify.
```

## Creative sparks

Add one to the end of the master prompt. Each is a starting point, not a design.

```text
Spark: silence. The most frightening thing on this site is what is missing.
```

```text
Spark: paper. The sky that morning was full of office paper.
```

```text
Spark: the manhunt. The visitor is always getting closer, for ten years.
```

```text
Spark: an ordinary Tuesday. Begin with a bright blue sky and nothing wrong.
```

```text
Spark: weight. Every choice he made gets physically heavier on the page.
```

```text
Spark: the map. One man in hiding, and every place his orders reached.
```

```text
Spark: daylight. No dark backgrounds anywhere. Make brightness frightening.
```

```text
Spark: he shrinks. He starts by filling the screen and ends too small to see.
```

```text
Spark: type only. No photographs at all. Words, numbers and space do everything.
```

## If the first concepts are safe or familiar

```text
These are the ideas anyone would have. Name the cliché behind each one, throw all
three away, and propose three more. Each must be impossible to mistake for the
others in a thumbnail, and must only make sense for this subject. The facts and
rules stay the same.
```

## Review prompt

```text
Review the website you just built as a strict outside critic. Fix what you find,
then list the changes.

1. Facts: compare every number, date and name with the facts list and its source.
2. Target: could anyone read this as blaming Saudis, Arabs, Muslims or his family?
   Could a supporter of al-Qaeda enjoy it or share it? Change whatever allows that.
3. Official look: could a visitor think this is a government website?
4. Images: is every author, source and licence listed on the legal page?
5. Use: test at 375 and 1440 pixels wide, by keyboard alone, with reduced motion,
   and with JavaScript errors showing.
6. Originality: does it use anything from the "already used" list? What would you
   see in ten other memorial sites? Replace the weakest familiar part.
7. Words: cut every sentence the images already say.
```

## Prompt for editing this version

Use this one when you want an AI tool to change this project, not replace it.

```text
Read README.md before you change anything. This is a static website in site/, with
no build step. Keep relative paths, no inline scripts, and the opening notice,
"not a government site" line, family statement and image credits. Colours are at the
top of site/assets/css/style.css and animation settings are in
site/assets/js/config.js. After each change run "python tools/check.py", then look
at the page on phone and desktop sizes.

My change: [DESCRIBE IT HERE]
```
