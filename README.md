# The Last Generation of Experts?

**Machines Awake, Incident Files.** An investigation into the jobs AI was supposed to take, and the ones it is quietly taking instead.

In 2016, Geoffrey Hinton said "people should stop training radiologists now", because within five years, or maybe ten, AI would be better at the job. In 2026 his deadline ran out, so we opened three case files and checked what really happened.

This repository holds the research behind the episode: every source, our own data analysis, the full transcript and the code for the on-screen scenes.

## What we found

| Case file | Replaced? | In one line |
|---|---|---|
| 1. Radiologists | No | More radiologists than ever: a record 1,083 training places in 2026, and Mayo Clinic's team is 55% bigger than in 2016. AI sits next to the doctor in almost 9 in 10 practices, but only 3 of more than 1,000 cleared radiology AI tools were tested in a real trial with patients. |
| 2. Coders | The seniors, no. The beginners, maybe. | Layoff numbers blamed on AI are shaky, and a controlled study found experienced developers were slower with AI. What clearly changed is the job ads: in the most AI-exposed jobs, beginner ads fell from 3 in 10 (2021) to 1 in 10 (2026). |
| 3. Graduates | Not fired. Never hired. | Jobs for 22 to 25 year olds in AI-exposed fields are 19% behind trend (Stanford). They didn't go off to found startups: our own Census analysis shows about 2 in 100 young graduates are self-employed, the same as in 2019. |

Then we look back at 1920s switchboard automation, which hit the people already in the job. Today it runs the other way: the people inside keep their seats and the newcomers find the door shut. The ending asks what happens in ten years if nobody trains the next generation of experts. Radiology survived partly because its training is required by law and paid for by the public; most professions have no such ladder.

That last part is a **projection, not a measurement**. It only happens if nothing changes.

## Our own analysis: where did the young graduates go?

We tested a popular theory, that young graduates are skipping the job market to start companies with AI. We pulled the US Census Bureau's Current Population Survey (basic monthly public-use files) for the same eight months (February to September) of every year from 2019 to 2026, about 10,000 records a year for graduates aged 22 to 25.

- `data/cps_young_grads_2019_2026.csv`: the results, by year, for three groups: graduates aged 22 to 25, graduates aged 30 to 45 (for comparison), and non-graduates aged 22 to 25.
- `analysis/cps_method.md`: exactly which survey variables and codes we used, the weights, and the caveats.

Headline results (graduates aged 22 to 25, 2019 vs 2026):

| Measure | 2019 | 2026 |
|---|---|---|
| Employed | 79.4% | 78.1% |
| Unemployment rate | 4.6% | 6.2% |
| Self-employed, share of those working | 1.73% | 2.01% |
| Enrolled in school (ages 22 to 24) | 24.1% | 25.8% |

Self-employment barely moved, so new businesses can't be where the missing hires went. Unemployment rose, but it rose for older graduates too (1.7% to 2.5%). Small subgroups, such as young graduates in computer jobs, are too noisy to read year to year; we say so in the method notes and don't put them on screen.

The analysis was run directly on the Census Bureau's public files. The method notes list every variable code, so anyone can reproduce it.

## What's in this repository

| Path | What it is |
|---|---|
| `SOURCES.md` | Every figure in the episode, its source, and the period it covers. Clip credits too. |
| `transcript/transcript.md` | The full narration as voiced, with clip descriptions and section times. |
| `data/` | Our Census analysis results (CSV). |
| `analysis/` | The method for our Census analysis. |
| `scenes/` | The HTML/JavaScript pages behind every on-screen paper scene. Each page exposes `renderAt(t)`; we rendered them frame by frame in headless Chrome. Timing values are passed as URL parameters. Fonts: Archivo Black and Inter. |

Not included: the news and YouTube clips (owned by their creators; credited in `SOURCES.md` and on screen), the narration audio, and the finished video.

## Notes on honesty

- Layoff reasons come from what companies say. Some firms may be using AI as a cover story; we say so in the episode.
- Where a newer figure didn't exist, we used the latest one and labelled it in `SOURCES.md`.
- The narration uses an AI voice (ElevenLabs).

## Credits

Produced by MiraNova Media for Machines Awake. Research, scripting and production were done with help from Claude (Anthropic).
