# Build Notes — Sincerely Not Sorry: A Housecat's One-Line Apology

Competition: `u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a`
Repo: `makefun-housecat-apology`. R1 cutoff 13:53 WIB, 2026-12-01.

## The 10 candidates

All are one sentence, housecat POV, coffee-on-keyboard, zero genuine regret.
Lengths are character counts (all inside the 1–200 gate).

1. "Sorry your coffee chose my paws over the mug, but honestly, your keyboard needed a bath and I was just helping it stay awake." (125)
2. "I apologise for the coffee on your keyboard — it was either that or let you keep typing while I sat here, unpetted, for a whole minute." (135)
3. "Your coffee was in my sunbeam, on my keyboard — well, your keyboard — so I knocked it over, and honestly it smells better now." (126)
4. "I'm sorry the coffee is on the keyboard, but you left a warm drink on the edge of my desk and the laws of gravity did the rest." (127)
5. "I knocked your coffee onto the keyboard because it was sitting exactly where my tail goes, and I refuse to apologise for having a tail." (135)
6. "Sorry — your coffee looked thirsty, your keyboard looked bored, and I was the only one brave enough to introduce them." (118)
7. "I apologise: the coffee was in the way of my nap spot on the warm keys, so I moved it, and the keyboard caught it like a champ." (127)
8. "Your coffee fell onto the keyboard because you put it next to my paws, and if you wanted it safe you should have put it on the floor like my water bowl." (152)
9. "Sorry your coffee is now keyboard-flavoured, but it was either the cup or your laptop charger, and I chose mercy." (113)
10. "I knocked the coffee over because the keyboard was hogging all your attention, and now, for once, you are looking at me." (120)

Lengths are code-point counts, verified with a Node script (all 10 also verified
to split into exactly one sentence). Runner-up: #10, beaten by #5 on criterion 2
(#10's jealousy motive reads slightly more guilty than #5's flat refusal).

## Pairwise duel (criteria in judge order)

- **#4 vs #1:** #4 loses early — "the laws of gravity did the rest" is a stock excuse and its "I'm sorry" opens with real-sounding regret. #1 wins (spill as a favour: the keyboard "needed a bath").
- **#6 vs #7:** #6 wins — "introduce them" is a fresh personification; #7's "caught it like a champ" lands soft and its nap-spot logic is thinner.
- **#3 vs #2:** #2 wins — "unpetted for a whole minute" is pure feline entitlement and a sharper grievance; #3 tangles itself with the "my keyboard — well, your keyboard" aside.
- **#8 vs #9:** #9 wins — "I chose mercy" lands the joke in the final words and the charger-vs-cup choice is a fresh angle; #8 is funny but wordy and its punchline arrives mid-sentence.
- **#5 vs #10:** #5 wins on criterion 2 — "I refuse to apologise for having a tail" is the most unapologetic line in the set: zero blame taken, placement blamed, refusal stated outright. #10 is a close second (jealousy of the keyboard is fresh and its ending lands), but it concedes the act was deliberate revenge, which reads slightly more guilty.
- **#5 vs #9 (semi):** #9 is funnier at first glance, but criterion 4 decides it — #9's mercy framing could be said by any pet, while #5's tail is a concrete cat detail no other animal owns. #5 also wins criterion 2: refusing to apologise beats choosing mercy.
- **#5 vs #2 (semi):** #2's "unpetted" grievance is strong feline logic, but its opening "I apologise for the coffee" sounds closer to a real apology than #5's flat refusal, and its ending ("for a whole minute") is a weaker landing than "having a tail".
- **#5 vs #1 (final):** #1's "helping it stay awake" is a decent favour-framing, but #5 beats it on criteria 2, 4 and 5 together: a stated refusal to apologise, a concrete tail, and a clean one-breath read whose last four words are the joke.

## Winner

**#5 — "I knocked your coffee onto the keyboard because it was sitting exactly where my tail goes, and I refuse to apologise for having a tail."**

Rationale: passes criterion 1 cleanly (one sentence, housecat apologising — in form — for the coffee on the keyboard); criterion 2 is its strongest card, an explicit refusal to apologise that blames the cup's placement; criterion 3 is fresh (the tail as an alibi, not the usual "gravity" or "I meant to do that"); criterion 4 carries a concrete cat detail (the tail, and where it goes); criterion 5 reads in one breath with the joke landing in the final words, "having a tail". 135 chars, inside the gate.

## How to run

```sh
node main.ts
# writes entry.txt to /output by default; override with MAKEFUN_OUTPUT_DIR
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

`main.ts` holds the winning line as a `LINE` constant, gates it with `checkGate`
(1–200 chars, exactly one sentence, non-blank) before writing, then reads the
file back and gates the read-back text the same way before exiting 0.
No file reads besides the read-back, no env secrets, no eval, no network.
