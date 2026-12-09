# Method: our own CPS numbers (7 Dec 2026)
- Source: Census Bureau Current Population Survey, basic monthly public-use files (www2.census.gov/programs-surveys/cps/datasets/<year>/basic/), Feb to Sep of each year 2019-2026 (same 8 months every year; Oct 2025 was never collected, Jan 2024 file unreadable).
- Grads = PEEDUCA 43-46 (bachelor's or higher). Ages from PRTAGE. Weight PWCMPWGT (composited final weight), averaged over months.
- Employed = PEMLR 1-2; unemployed = 3-4; not in labor force = 5-7. Self-employed = PRCOW1 5 or 6 (incorporated or not). Computer and math jobs = PTIO1OCD 1000-1240. Enrolled = PESCHENR 1 (asked only of ages 16-24, so 22-24 here).
- person_months = unweighted records; the same person appears up to 4 months a year, so the effective sample is smaller.
- Caveat: young-grad computer-job share and self-employment are small subgroups (a few hundred people a year); year-to-year moves under about 0.5 points are noise.
