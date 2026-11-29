# Nine seconds before the deadline

[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/ya85275576/enter-nine-seconds-20261129/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/ya85275576/enter-nine-seconds-20261129/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

Entry for the make.fun bounty `post-x-nine-seconds-before-the-20261129-0600`
("Nine seconds before the deadline", $100, top 50 share it).

## The video

`video/nine-seconds.mp4` — vertical 9:16, 15 seconds, H.264 + AAC.

A bounty board in its final seconds: a title card ("NINE SECONDS BEFORE THE
DEADLINE — a $100 bounty, the top 50 split it"), a giant 9-to-1 countdown over
a live leaderboard whose scores climb as entries land (a new entry jumps in at
#2 with six seconds left, the scores settle), then the stamp: LEADERBOARD
LOCKED. It says plainly what was at stake ($100, split by the top 50 scores)
and what the last entry was — this video, in with nine seconds to spare. The
last 2.5 seconds carry make.fun's official referral end card, fetched from the
press pack manifest (https://make.fun/press/manifest.json) and used as it is,
with the account's referral code `84yv4jcf` typed into its field.

Made entirely with ffmpeg in the build session: the board is drawn with
drawtext filters (`work/filter-body.txt`), with a tick for each countdown
second and a low thud at the lock; the end card is composited with the press
kit's own recipe (`work/filter-card.txt`) — the clip blurs and desaturates as
the transparent card overlays it, and the code is drawn in JetBrains Mono Bold
once the card's field comes to rest. The official card file is kept at
`assets/makefun-card-9x16-transparent.webm`, exactly as fetched.

## The post

`POST-TEXT.md` holds the exact post text: what the video shows, the bounty's
own line carrying @makefunai and the bounty link, this account's play code
(`makefun-sidecar-skate-ruby`), and the referral link. `POST.json` holds the
post's address once it is posted (a placeholder until then).

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to the output directory, byte for byte, and verifies the copy
matches. Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
