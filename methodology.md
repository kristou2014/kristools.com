# Methodology and sources

This page collects, for the tools that state them, the calculation method and the official sources quoted on the tool's own documentation. Nothing here is added from outside: each block is the text published under the tool, copied from the English page. Tools whose documentation does not name a source are not listed. Results are indicative estimates and do not replace professional advice (see the site's [terms](https://kristools.com/terms)).

The site's [about page](https://kristools.com/about) states: each tool applies a published method (an official rate table, a statute, a technical standard or a formula recognised in its field); values that change every year (tax brackets, caps, rates) are dated in the documentation.

437 tools are documented below, grouped by family.

## Salary and contract (42 tools)

### [French Gross to Net Salary Calculator (brut en net)](https://kristools.com/calculator/french-gross-to-net-salary)

**How the tool calculates**
Annual gross (or monthly × 12) × (1 − rate), with 23% for non-executive staff and 25% for executives. Monthly net is annual net divided by 12; the contributions shown are the gap between gross and net.

**Sources and dates:** [service-public.gouv.fr page on employee contributions](https://www.service-public.gouv.fr/particuliers/vosdroits/F2302) (checked by the administration on 01/01/2026, rates in force from 1 January 2026); [2026 annual social security ceiling](https://www.service-public.gouv.fr/particuliers/actualites/A15386) of €48,060, i.e. €4,005 a month (checked 14/10/2026)

### [US W-2 vs 1099 Calculator: Employee or Contractor Pay](https://kristools.com/calculator/us-w-2-vs-1099-calculator)

**Formulas**

- W-2: gross = salary + bonus; FICA = 6.2% up to $184,500 + 1.45%; income tax = gross × (federal rate + state rate); net = gross − FICA − income tax.
- 1099: billable hours = (260 − unpaid days) × 8; profit = fees − expenses; SE Tax = 92.35% of profit × (12.4% up to the cap + 2.9%); QBI = 20% × (profit − ½ SE Tax − health insurance); net = fees − expenses − health − SE Tax − income tax.
- Break-even rate = (W-2 net + 401(k) match + expenses + health) ÷ [1 − (federal + state + 15.3%) × 0.85] ÷ billable hours; it is compared with the W-2 hourly rate = salary ÷ ((260 − paid days off) × 8).
- Winning status: 1099 net compared with W-2 net plus the 401(k) match. The health insurance subsidy is not added, since the 1099 net already deducts the premium the contractor pays.

**Sources and dates:** 2026 Social Security wage base of $184,500 ([Social Security Administration](https://www.ssa.gov/news/en/cola/factsheets/2026.html), effective 01/01/2026); FICA and SE Tax rates from the Internal Revenue Code (sections 1401, 1402 and 3101); 20% QBI deduction made permanent by [P.L. 119-21 of 04/07/2025](https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm) (checked 14/10/2026). An estimate, not a substitute for a tax adviser.

### [French Mileage Allowance Calculator: Tax Scale and Expenses](https://kristools.com/calculator/european-mileage-allowance)

**The scale used (d = annual km)**
PowerUp to 5,000 km5,001 to 20,000 kmOver 20,000 km3 CV or lessd × 0.529(d × 0.316) + 1,065d × 0.3704 CVd × 0.606(d × 0.340) + 1,330d × 0.4075 CVd × 0.636(d × 0.357) + 1,395d × 0.4276 CVd × 0.665(d × 0.374) + 1,457d × 0.4477 CV or mored × 0.697(d × 0.394) + 1,515d × 0.470For a fully electric car, the result is multiplied by 1.2. The tool then compares this allowance with 10% of net taxable salary, bounded between €509 and €14,555, and multiplies the difference by your marginal tax rate.

**Sources and dates:** mileage scale for 2025 income, unchanged since 2023, 20% uplift for electric vehicles ([service-public.gouv.fr, news item of 9 April 2026](https://www.service-public.gouv.fr/particuliers/actualites/A14686)); 10% flat deduction capped at €14,555 with a €509 minimum ([impots.gouv.fr](https://www.impots.gouv.fr/particulier/questions/comment-puis-je-beneficier-de-la-deduction-forfaitaire-de-10), 2025 income filed in 2026) (checked 14/10/2026).

### [French ARE Unemployment Calculator: Rupture Conventionnelle](https://kristools.com/calculator/french-severance-calculator)

**What the tool calculates**

- **Payment**: 1/4 of a month per year up to 10 years, 1/3 beyond, part years pro rata; the extra negotiated amount bears 9.7% CSG-CRDS (French social levies).
- **ARE**: daily reference wage (SJR) = monthly salary × 12 ÷ 365; gross benefit = the higher of 40.4% of SJR + €13.18 or 57% of SJR, between €32.13 and 75% of SJR, minus a 3%-of-SJR pension deduction (never below €32.13), × 30.42 for a month.
- **Deferrals**: 7 days + paid-leave pay ÷ SJR (30 days at most in the tool) + above-statutory amount ÷ 111.8 (150 days at most).

**Sources and dates:** French Labour Code, art. [R1234-2](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000035644692) and [L1237-13](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019071182); [Unédic](https://www.unedic.org/la-reglementation/fiches-thematiques/allocation-d-aide-au-retour-a-l-emploi-are): ARE amounts uprated on 1 July 2025 and unchanged on 1 July 2026, divisor 111.8 ([circular 2026-01](https://www.unedic.org/la-reglementation/circulaires/prescription-circulaire-no-2026-01-du-02-janvier-2026), from 1 January 2026); durations: amendment no. 2 of 10 April 2026 to the unemployment insurance agreement, approved by order of 19 June 2026 (checked 14/10/2026).

### [Prime d'activité Simulator: French In-Work Benefit (CAF)](https://kristools.com/calculator/prime-dactivite-simulator)

**The formula used by the tool**
**Benefit = household flat amount + 59.85% of earned income + bonuses − household resources** (earned income + other resources + housing deduction, deemed to be at least the flat amount)

- Flat amount: €638.28 for one person, increased by 50% for the second household member, 30% for the third and fourth, and 40% for each child beyond the second (a couple with one child gets 1.8 times the base).
- Individual bonus: zero below €687.35 net, rising to €181.19 from €1,426 net, computed for you and for your partner.
- Housing deduction (forfait logement): €76.59 (1 person), €153.19 (2) or €189.57 (3 or more), applied if you receive housing benefit, own your home or are housed free of charge.

**Sources and dates:** formula of [article L842-3](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037994814) of the French Social Security Code; €638.28 flat amount set by [decree no. 2026-222 of 30 March 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053733855), in force from 1 April 2026; 59.85% rate from decree no. 2025-292 of 29 March 2025, applied since 1 April 2025; housing deduction from the CAF scale of 1 April 2026; the tool's bonus uses the April 2024 scale, official cap €240.63 since 1 April 2026 ([service-public.gouv.fr guide](https://www.service-public.gouv.fr/particuliers/vosdroits/F2882), checked on 14/10/2026).

### [Salary Calculator USA: Take-Home Paycheck After Taxes](https://kristools.com/calculator/salary-calculator-usa)

**2026 federal income tax brackets**
RateSingleMarried filing jointlyHead of household10%$0 to $12,400$0 to $24,800$0 to $17,70012%$12,400 to $50,400$24,800 to $100,800$17,700 to $67,45022%$50,400 to $105,700$100,800 to $211,400$67,450 to $105,70024%$105,700 to $201,775$211,400 to $403,550$105,700 to $201,75032%$201,775 to $256,225$403,550 to $512,450$201,750 to $256,20035%$256,225 to $640,600$512,450 to $768,700$256,200 to $640,60037%over $640,600over $768,700over $640,600Standard deduction$16,100$32,200$24,150The rates apply to taxable income, after the standard deduction (Rev. Proc. 2025-32, sections 4.01 and 4.14).

**Sources and dates:** 2026 federal brackets and standard deductions from [Rev. Proc. 2025-32](https://www.irs.gov/pub/irs-drop/rp-25-32.pdf) and IRS release IR-2025-103 of 09/10/2025 (rates made permanent by the OBBBA, P.L. 119-21); $184,500 Social Security wage base and the 6.2% and 1.45% rates from [IRS Publication 15 (2026)](https://www.irs.gov/publications/p15); 0.9% Additional Medicare Tax from the IRS (Topic 560); $24,500 401(k) limit from IRS release IR-2025-111 of 13/11/2025; state rates, brackets, deductions and exemptions from the [Tax Foundation table "State Individual Income Tax Rates and Brackets, 2026"](https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/) of 17/02/2026, updated 19/02/2026 (for Idaho and Vermont it shows 2025 inflation-adjusted brackets, and for Vermont 2025 deductions, because the 2026 figures were not yet published); North Dakota 2026 brackets ($49,575 and $250,400 single, $82,800 and $304,850 joint) from the rate schedule in the [2026 Form ND-1ES](https://www.tax.nd.gov/sites/www/files/documents/forms/individual/2025-iit/28709-form-nd-1es-2026.pdf) of the Office of State Tax Commissioner (December 2025); California 2026 brackets, $5,900 / $11,800 standard deduction and $158 / $316 credit from the [California FTB (Tax News, October 2026)](https://www.ftb.ca.gov/about-ftb/newsroom/tax-news/2026/10.html); Massachusetts 4% surtax above $1,107,750 from the Massachusetts DOR; Georgia 4.99% and $15,000 / $30,000 deduction from the [Georgia DOR](https://dor.georgia.gov/taxes/important-tax-updates) (2026 Income Tax Changes); New York $107,650 threshold from the IT-201 instructions (NY DTF). Alabama, Arkansas, Connecticut, Missouri and Oregon: the states' 2026 withholding publications (Alabama DOR withholding tables and instructions, January 2026; Arkansas DFA withholding formula revised after HB 1001; Connecticut DRS TPG-211, December 2025; Missouri DOR withholding table updated 01/11/2025; Oregon DOR publication 150-206-436 of 31/12/2025). Federal amounts, California and Massachusetts checked on 09/11/2026; other states on 22/10/2026.

### [US Time Card Calculator: Weekly Hours, Breaks and Overtime](https://kristools.com/calculator/time-card-calculator)

**The calculation**

- Daily hours = end time − start time − meal break (0, 30, 45 or 60 minutes deducted; a 15-minute break is paid and stays counted). A shift ending after midnight is counted across 24 hours: 10 pm to 6 am with a 30-minute break is 7.5 hours.
- Regular hours = up to 40 a week, paid at the base rate.
- Overtime = hours above 40 up to the double-time threshold, paid at the chosen multiplier (1.5x by default; 1.25x, 1.75x or 2x available, although 1.25x is below the 1.5x federal minimum).
- Double time = hours above the weekly threshold (60 by default), paid at 2x.

**Sources and dates:** hours over 40 a week paid at least 1.5 times the regular rate (Department of Labor, [Fact Sheet 56A](https://www.dol.gov/agencies/whd/fact-sheets/56a-regular-rate), revised December 2019); short breaks paid and meal periods of 30 minutes or more unpaid (Department of Labor, [Breaks and Meal Periods](https://www.dol.gov/general/topic/workhours/breaks) page); California daily thresholds of 8 and 12 hours (Labor Commissioner, [overtime FAQ](https://www.dir.ca.gov/dlse/faq_overtime.htm)) (checked on 14/10/2026).

### [US Overtime Calculator: FLSA 1.5x, Double Time and Paycheck](https://kristools.com/calculator/overtime-calculator)

**The calculation**

- Regular rate = (base rate × all hours + weekly bonus) ÷ total hours.
- Gross = regular hours × regular rate + overtime hours × regular rate × 1.5 + double-time hours × regular rate × 2.
- Deductions: Social Security 6.2% and Medicare 1.45% (FICA), then federal and state income tax at the rates you enter, applied to gross pay.

**Sources and dates:** hours over 40 a week paid at 1.5 times the regular rate, found by dividing total weekly pay by hours worked (Department of Labor, [Fact Sheet 56A](https://www.dol.gov/agencies/whd/fact-sheets/56a-regular-rate), revised December 2019); in California, overtime over 8 hours a day and double time over 12 hours (Labor Commissioner, [overtime FAQ](https://www.dir.ca.gov/dlse/faq_overtime.htm)); 2026 FICA rates of 6.2% and 1.45% ([SSA 2026 COLA fact sheet](https://www.ssa.gov/news/en/cola/factsheets/2026.html), effective 1 January 2026) (checked on 14/10/2026).

### [French Severance Pay Calculator and Mutual Termination](https://kristools.com/calculator/french-severance-pay-calculator)

**The tool's formula**
Reference salary = the better of the gross average over the last 12 months and over the last 3 months. Statutory payment = 1/4 of that salary per year up to 10 years, then 1/3 per year beyond, part years pro rata. The tool adds the negotiated amount, deducts 9.7% CSG-CRDS (French social levies) on that part (and on any statutory part above €96,120, i.e. 2 PASS, or on the whole payment above €480,600, i.e. 10 PASS) and works out the France Travail deferral it triggers.

**Sources and dates:** French Labour Code, art. [L1234-9](https://code.travail.gouv.fr/code-du-travail/l1234-9), [R1234-2](https://code.travail.gouv.fr/code-du-travail/r1234-2), [R1234-4](https://code.travail.gouv.fr/code-du-travail/r1234-4) and L1237-13; income tax exemption (capped at €288,360) and social contribution exemption (€96,120) for 2026, with a PASS of €48,060 set by order of 22 December 2025; divisor 111.8 and 150/75-day caps ([Unédic circular 2026-01](https://www.unedic.org/la-reglementation/circulaires/prescription-circulaire-no-2026-01-du-02-janvier-2026), from 1 January 2026); 40% employer contribution (Social Security Code art. [L137-12](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047452702), terminations ending from 1 January 2026) (checked 14/10/2026).

### [Day Rate to Salary Converter and TJM Calculator (France)](https://kristools.com/calculator/day-rate-to-salary-converter)

**Calculations by status**

- **Micro-business (BNC)**: contributions = turnover × (25.6% + 0.2% training levy), or turnover × (19.2% + 0.2%) if you tick the ACRE box. Income tax is estimated as marginal rate × 66% of turnover (flat 34% allowance). Your actual expenses come off the net but reduce neither contributions nor tax.
- **EURL or sole trader on actual profit (TNS)**: the available amount (turnover − expenses) is divided by 1.45, i.e. contributions of about 45% of net pay. Tax is computed on 90% of that pay (10% allowance).
- **SASU (president taxed as an employee)**: the available amount is divided by 1.82, about 82% of charges relative to net, with the same 10% allowance before tax.
- **Portage salarial**: 48% of the available amount is kept as net salary before tax (management fees of about 7% plus contributions), with the same 10% allowance before tax.In "Target net income → day rate" mode, the calculation runs the other way: day rate = (target net × 12 + annual expenses) ÷ (1 − charges rate) ÷ billed days, rounded up to the euro. For €3,000 net a month, €2,400 of expenses, 22% charges and 210 days, you need €235 a day, i.e. €49,231 of revenue.

The equivalent permanent-contract (CDI) gross salary is the annual after-tax net divided by 0.75.

**Sources and dates:** 25.6% overall rate for BNC micro-entrepreneurs under the general scheme, in force since 1 January 2026 ([Entreprendre Service Public news item of 27 February 2026](https://entreprendre.service-public.gouv.fr/actualites/A18823)); 19.2% rate with ACRE for businesses created since 1 July 2026 (decree no. 2026-69); 0.2% training levy for liberal professions (French Labour Code, article [L6331-48](https://code.travail.gouv.fr/code-du-travail/l6331-48)); 34% micro-BNC allowance (minimum €305) and €83,600 ceiling for 2026 receipts ([service-public sheet F23267](https://entreprendre.service-public.gouv.fr/vosdroits/F23267)) (checked on 14/10/2026).

### [French Paid Leave Calculator: Accrued Days and Payout](https://kristools.com/calculator/french-paid-leave-calculator)

**What the tool calculates**

- **Entitlement**: months of presence × 25/12 (business days) or × 2.5 (working days), plus seniority and carry-over days, minus days taken.
- **RTT**: (weekly hours − 35) × 44 weeks ÷ (weekly hours ÷ 5), prorated by months.
- **Payout**: one tenth of (monthly salary × months + prorated bonuses) is spread over the days accrued in the period, then multiplied by the balance; salary maintenance is monthly salary ÷ 21.67 (business days) or ÷ 26 (working days) per day. The tool keeps the higher amount.

**Sources and dates:** French Labour Code, [article L3141-3](https://code.travail.gouv.fr/code-du-travail/l3141-3) (version of 10/08/2016), [article L3141-5-1](https://code.travail.gouv.fr/code-du-travail/l3141-5-1) (Law no. 2024-364 of 22 April 2024, in force 24/04/2024), [article L3141-24](https://code.travail.gouv.fr/code-du-travail/l3141-24) (version of 24/04/2024) and article L3141-28 (payout on termination); service-public.gouv.fr, [paid leave in the private sector](https://www.service-public.gouv.fr/particuliers/vosdroits/F2258) (updated 30/04/2026) and [calculating holiday pay](https://www.service-public.gouv.fr/particuliers/vosdroits/F33359) (checked 06/02/2026) (checked 14/10/2026)

### [French Timesheet Calculator: Hours and Overtime (35h)](https://kristools.com/calculator/french-timesheet-calculator)

**The calculation**

- Daily hours = (morning out − morning in) + (afternoon out − afternoon in). The lunch break is the gap between the two ranges and is not counted.
- Regular hours = the smaller of the weekly total and 35 hours (or contract hours, if lower).
- Tier 1 = the first 8 hours above that threshold, paid at hourly rate × (1 + 25%).
- Tier 2 = the following hours, paid at hourly rate × (1 + 50%).Both rates can be changed: a company or industry agreement may set other premiums of at least 10% each.

**Sources and dates:** 35-hour legal week counted per calendar week, premiums of 25% from the 36th to the 43rd hour then 50%, agreed rates of at least 10% (French Labour Code, articles [L3121-27](https://code.travail.gouv.fr/code-du-travail/l3121-27), [L3121-33](https://code.travail.gouv.fr/code-du-travail/l3121-33) and [L3121-36](https://code.travail.gouv.fr/code-du-travail/l3121-36); [service-public sheet F2391](https://www.service-public.gouv.fr/particuliers/vosdroits/F2391) checked 08/06/2026); break of at least 20 consecutive minutes once daily work reaches 6 hours (article [L3121-16](https://code.travail.gouv.fr/code-du-travail/l3121-16)) (checked on 14/10/2026).

### [Resignation Notice Period & Formal Letter Generator](https://kristools.com/calculator/resignation-notice-period)

**How the tool calculates**
Months are counted from date to date starting on the notification date: one month’s notice starting on the 14th ends on the 14th of the following month. If that date does not exist in the final month, notice ends on the last day of that month, following the rule for deadlines in months in the French Code of Civil Procedure. Extra days are then added. The tool shows that last day (the contract ends that evening) and the calendar days left. Defaults: 3 months for an executive CDI, 1 month for non-executive staff, 2 days (48 hours) to end a trial period; change them to match your collective agreement or contract.

**Sources and dates:** French Labour Code, [article L1237-1](https://code.travail.gouv.fr/code-du-travail/l1237-1) (notice set by law, agreement or custom, in force since 01/05/2008) and [article L1221-26](https://code.travail.gouv.fr/code-du-travail/l1221-26) (48 hours, 24 hours before 8 days of presence, version of 27/06/2008); French Code of Civil Procedure, [article 641](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006411002) (deadlines in months, in force since 01/01/1976); service-public.gouv.fr, [resigning from a CDI](https://www.service-public.gouv.fr/particuliers/vosdroits/F2883) (updated 08/07/2026) (checked 14/10/2026)

### [Salary Raise Negotiation & Employer Total Cost Simulator](https://kristools.com/calculator/salary-raise-negotiation)

**How the tool calculates**

- **New gross** = current gross × (1 + raise %), or the target amount entered.
- **Monthly net** = gross ÷ 12 × (1 − 25% for executives or 22% for non-executives).
- **Take-home** = net × (1 − withholding tax rate entered, 11% by default).
- **Extra employer cost** = increase in annual gross × 1.42.

**Sources and dates:** [Entreprendre Service Public page on the single degressive general reduction (RGDU)](https://entreprendre.service-public.gouv.fr/vosdroits/F24542) (checked 15/06/2026; in force since 1 January 2026, annual minimum wage used €21,876.40, formula with P = 1.75 and a maximum coefficient of 0.3981 below 50 staff) (checked 14/10/2026)

### [Remote Work Allowance Calculator and Actual Expenses](https://kristools.com/calculator/remote-work-allowance-calculator)

**What the tool calculates**

- **Remote days** = days per week × weeks worked.
- **Allowance** = days × €2.70 (URSSAF scale), or the agreed monthly flat rate × 12.
- **Actual costs** = (rent or mortgage interest × 12 + insurance) × floor-area share × time share, plus energy × floor-area share × time share, plus internet × 50% × time share, plus amortised equipment. Floor-area share = office ÷ home; time share = remote days ÷ 5.
- **Net balance** = commuting and lunch savings + allowance − actual costs.

**Sources and dates:** French [order of 4 September 2025 on business expenses, article 6](https://www.legifrance.gouv.fr/eli/arrete/2025/9/4/TSSS2523915A/jo/article_6), 2026 caps published by [Entreprendre Service Public](https://entreprendre.service-public.gouv.fr/actualites/A18043) on 7 January 2026 (€2.70 a day, €59.40 a month, €11 a month for one day a week; €3.30 and €72.60 under an agreement); [impots.gouv.fr](https://www.impots.gouv.fr/particulier/questions/comment-declarer-mes-frais-engages-au-titre-du-teletravail-domicile-en-2020) guidance on remote work costs for 2025 income (deductible flat rate of €626.40 a year, allowance added back if actual costs are claimed) (checked 14/10/2026)

### [French Sick Leave Pay Simulator: IJSS and Employer Top-up](https://kristools.com/calculator/sick-leave-salary)

**Formula used**
Daily salary = gross monthly pay ÷ 30.42; it is used for the employer top-up and for work accidents. For ordinary sickness, IJSS = 50% of the daily base salary, i.e. the last 3 gross salaries ÷ 91.25 (the tool takes 3 times the monthly pay entered), capped at €85.93 (3 × 1.4 × minimum wage ÷ 91.25), after a 3-day waiting period. The statutory employer top-up (article L1226-1 of the Labour Code) is 90% of the daily salary minus the same day's IJSS for 30 days, then 66.66% minus IJSS for 30 days; each period gains 10 days per full 5 years of service beyond the first year, up to 90 days, and the top-up stops after that. It starts on day 8 of absence, except after a work accident or occupational disease, when it is due from day 1; commuting accidents keep the 7-day waiting period (article D1226-3). Net pay is estimated at 93.3% of IJSS (CSG 6.2% and CRDS 0.5%); the top-up and the usual salary lose the employee contribution rate you enter, 22% by default (leaving 78% of gross).

**Sources and dates:** 1.4 × minimum wage cap for leave starting from 1 April 2025 ([decree 2025-160 of 20 February 2025](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051223695)); minimum wage €1,867.02 from 1 June 2026 ([order of 22 May 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054126589)), used for leave starting from 1 July 2026 (article R323-4 of the Social Security Code); maximum benefit €42.97 and 3 waiting days ([Service Public](https://www.service-public.gouv.fr/particuliers/vosdroits/F3053)); French Labour Code, L1226-1 and [D1226-3](https://code.travail.gouv.fr/code-du-travail/d1226-3); commuting accident treated as a work accident: article L411-2 of the Social Security Code; work accident allowances (60%, 80%, 30.42, net salary minus 21%, €240.49 and €320.66 at 1 January 2026): ameli.fr, page "Accident du travail : prise en charge et indemnités journalières", updated 20 January 2026; annual social security ceiling of €48,060 (order of 22 December 2025, Urssaf); 0.226% cap: [decree 2026-909 of 30 September 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054930447), article 3, and €65.17 then €86.90 (ameli.fr, news of 22 October 2026); Syntec agreement, [article 9.2](https://www.legifrance.gouv.fr/conv_coll/id/KALIARTI000047513889); top-up period over 12 months: [D1226-4](https://code.travail.gouv.fr/code-du-travail/d1226-4) (checked 28/10/2026).

### [Annual Working Days & Executive RTT Allowance Calculator](https://kristools.com/calculator/rtt-allowance-calculator)

**Working out JNT under the forfait jours: the formula**
Potential working days = days in the year − Saturdays and Sundays of the year (104 in 2024, 2025 and 2026, 106 in 2028) − paid leave − seniority leave − bridge days − public holidays on weekdays. RTT or JNT = potential working days − contractual ceiling (0 if negative). The table applies this formula to a 218-day forfait with 25 working days of paid leave, no seniority day and no bridge day.

YearDaysSaturdays and SundaysWeekday holidaysJNT (218 days)202436610410920253651041082026365104992027365104711The tool counts Whit Monday as a public holiday off work, as do the figures published by Éditions Tissot (8 rest days in 2025, 9 in 2026). The 218-day ceiling already includes the solidarity day. If your agreement makes Whit Monday a working day, subtract 1 from the holidays field: the result goes up by one JNT.

**Sources and dates:** French Labour Code, Arts. [L3121-59](https://code.travail.gouv.fr/code-du-travail/l3121-59) (uplift of at least 10%), [L3121-64](https://code.travail.gouv.fr/code-du-travail/l3121-64) (218 days; arrivals and departures during the period left to the collective agreement) and [L3121-66](https://code.travail.gouv.fr/code-du-travail/l3121-66) (235 days); income-tax exemption for overtime and bought-back days up to €7,500 net a year ([service-public.fr, page checked 15 April 2026](https://www.service-public.gouv.fr/particuliers/vosdroits/F2617)); RTT monetisation extended to 31 December 2026 (impots.gouv.fr, checked 14/10/2026); partial-year method: [Legisocial, article of 18 December 2015 updated 29 September 2017](https://www.legisocial.fr/actualites-sociales/1701-gerer-une-convention-forfait-annuel-en-jours-en-cas-dentree-du-salarie-en-cours-de-periode.html); French national collective agreement for tour operators and guides of 19 April 2022, Art. 26.8 (Légifrance); Éditions Tissot (218-day ceiling including the solidarity day: article of 27 November 2023; rest days in 2025 and 2026: articles of 24 November 2024, updated 13 November 2025, and of 2 February 2026, updated 31 March 2026). Weekends and holidays computed from the calendar (checked 22/10/2026).

### [Décimo terceiro calculator: Brazil 13th salary instalments](https://kristools.com/calculator/brazil-13th-salary)

**Formula**

- **Gross 13th** = (salary + monthly average of variable pay) × months worked ÷ 12.
- **1st instalment** = half of the 13th, with no INSS or IRRF. The law sets it at half of the previous month's salary; the tool uses half of the calculated 13th.
- **INSS**: 2026 table applied to the 13th alone, not added to December pay.
- **IRRF**: final withholding on the 13th, base = 13th − INSS − R$ 189.59 per dependent (or the R$ 607.20 simplified discount if better), then the Lei 15.270/2025 reduction based on the gross 13th.
- **2nd instalment** = 13th − 1st instalment − INSS − IRRF.

**Sources and dates:** [Lei 4.090/1962](https://www.planalto.gov.br/ccivil_03/leis/l4090.htm) (1/12 per month, 15-day rule) and [Lei 4.749/1965](https://www.planalto.gov.br/ccivil_03/leis/l4749.htm) (advance from February to November, balance by 20 December); 2026 INSS table (Portaria MPS/MF nº 13 of 09/01/2026, [INSS](https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal)); IRRF table and reduction applied to the 13th from 01/01/2026 ([Lei 15.270/2025, art. 3-A § 3](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm), [Receita Federal 2026 tables](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026)) (checked on 15/10/2026).

### [Salário líquido calculator: Brazil CLT net salary 2026](https://kristools.com/calculator/brazil-clt-net-salary)

**Formula used**

- **INSS**: 7.5% up to R$ 1,621.00, 9% up to R$ 2,902.84, 12% up to R$ 4,354.27 and 14% up to the R$ 8,475.55 ceiling, each rate applying only to the part of the salary inside its band.
- **IRRF base**: gross minus the better of two options, legal deductions (INSS + R$ 189.59 per dependent + court-ordered alimony) or the R$ 607.20 simplified discount.
- **Tax**: monthly table (0% up to R$ 2,428.80, then 7.5%, 15%, 22.5% and 27.5% above R$ 4,664.68, minus the parcela a deduzir).
- **2026 reduction**: up to R$ 312.89 (tax brought to zero) when gross pay is R$ 5,000 or less; from R$ 5,000.01 to R$ 7,350, R$ 978.62 − 0.133145 × gross. The reduction uses gross salary, not the tax base.

**Sources and dates:** INSS table from Portaria Interministerial MPS/MF nº 13 of 09/01/2026, in force from January 2026 ([INSS monthly contribution table](https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal)); monthly IRRF table in force since May 2025 and reduction applying from 01/01/2026 ([Receita Federal 2026 tables](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026), [Lei 15.270 of 26/11/2025](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm)); worked examples from the [Receita Federal](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/exemplos-de-aplicacao-da-lei-15-270-2025) reproduced exactly (checked on 15/10/2026).

### [Rescisão CLT calculator: Brazil termination pay & FGTS fine](https://kristools.com/calculator/brazil-termination-pay)

**Items calculated**

- **Salary balance** = salary ÷ 30 × days worked in the final month.
- **Notice pay** = salary ÷ 30 × (30 + 3 per full year, 90 at most); half under an acordo. Its days extend the contract when counting avos.
- **Pro-rata 13th** = salary × avos ÷ 12 (a calendar month counts from 15 days).
- **Holiday** = salary × (12 per overdue period + avos since the last contract anniversary) ÷ 12, plus 1/3.
- **FGTS fine** = 40% of the balance (20% under an acordo), paid into the FGTS account.TerminationNoticePro-rata 13th and holidayFineWithout causeyesyes40%Acordohalfyes20%ResignationnoyesnoFixed term endsnoyesnoJusta causanonono

**Sources and dates:** [CLT, arts. 146 and 484-A](https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm); [Lei 12.506/2011](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12506.htm) (proportional notice); [Lei 4.090/1962](https://www.planalto.gov.br/ccivil_03/leis/l4090.htm) (13th salary); Lei 8.036/1990, art. 18 (40% fine, cited without link); 2026 INSS from Portaria MPS/MF nº 13 of 09/01/2026 ([INSS](https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal)) and 2026 IRRF table ([Receita Federal](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026)) (checked on 15/10/2026).

### [Finiquito Chile calculator: severance and leave pay (CLP)](https://kristools.com/calculator/finiquito-chile-calculator)

**Rules applied**

- Years-of-service severance (art. 163): 30 days of the last monthly pay per year and fraction over 6 months, up to 330 days, when the contract lasted at least one year and ended under art. 161.
- Pay in lieu of notice (arts. 161 and 162): one monthly pay if the employer did not give 30 days' notice.
- Base capped at 90 UF of the last day of the month before payment (art. 172).
- Surcharge when a court finds the dismissal unjustified (art. 168): 30% (art. 161), 50% (art. 159), 80% (art. 160), 100% for art. 160 no. 1, 5 or 6 without plausible reason.
- Proportional leave (arts. 67 and 73): 15 working days a year pro rata, turned into calendar days by adding the Saturdays and Sundays in the period.

**Sources and dates:** [Código del Trabajo, arts. 67, 73, 159 to 163, 168 and 172 (LeyChile)](https://www.bcn.cl/leychile/navegar?idNorma=207436), [Dirección del Trabajo, 90 UF cap](https://dt.gob.cl/portal/1628/w3-article-60604.html), [SII, 2026 UF values](https://www.sii.cl/valores_y_fechas/uf/uf2026.htm): 41,057.20 pesos on 30 Sep 2026, indicative and editable (checked 15 Oct 2026).

### [Liquidación laboral Colombia 2026: severance pay calculator](https://kristools.com/calculator/liquidacion-laboral-colombia)

**Formulas**

- Cesantías = (salary + allowance) × days ÷ 360 (art. 249 CST); interest = cesantías × days × 12% ÷ 360 (Ley 52 of 1975).
- Prima = (salary + allowance) × days in the half-year ÷ 360 (art. 306 CST).
- Leave: 15 working days a year (art. 186 CST), i.e. salary × days ÷ 720, minus days already taken.
- Dismissal without just cause (art. 64 CST): open-ended contract below 10 SMMLV, 30 days for the first year then 20 days per further year, pro rata; from 10 SMMLV, 20 then 15 days. Fixed term: wages up to the agreed end. Obra o labor: remaining time, at least 15 days.Days are counted in 30-day months, both ends included.

**Sources and dates:** [Código Sustantivo del Trabajo, art. 64 (Ley 789 of 2002)](https://normativa.colpensiones.gov.co/colpens/docs/codigo_sustantivo_trabajo_pr002.htm); minimum wage of 1,750,905 pesos from 1 Jan 2026 ([decrees 1469 of 2025 and 0159 of 2026](https://normativa.colpensiones.gov.co/colpensiones/compilacion/docs/decreto_0159_2026.htm)); [decree 1470 of 2025, 249,095-peso transport allowance](https://normativa.colpensiones.gov.co/colpensiones/compilacion/docs/decreto_1470_2025.htm); arts. 186, 249 and 306 CST and Ley 52 of 1975 cited without link (checked 15 Oct 2026).

### [Colombia net salary calculator 2026: salario neto (COP)](https://kristools.com/calculator/colombia-net-salary-calculator)

**Calculation**

- IBC = salary (70% for a salario integral), capped at 25 SMMLV.
- Health 4% and pension 4% of the IBC.
- Fondo de Solidaridad Pensional: 1% from 4 to 16 SMMLV, then 1.2%, 1.4%, 1.6% and 1.8% per one-SMMLV band up to 20, and 2% above.
- Withholding (procedure 1): salary − contributions − 25% exempt (cap 790 UVT a year, 3,447,955 pesos a month), then the art. 383 table in UVT.
- Transport allowance of 249,095 pesos when the salary is at most 2 SMMLV.

**Sources and dates:** minimum wage of 1,750,905 pesos from 1 Jan 2026 ([decrees 1469 of 2025 and 0159 of 2026](https://normativa.colpensiones.gov.co/colpensiones/compilacion/docs/decreto_0159_2026.htm)), [decree 1470 of 2025 (transport allowance)](https://normativa.colpensiones.gov.co/colpensiones/compilacion/docs/decreto_1470_2025.htm), [Ley 797 of 2003 (IBC, solidarity fund)](https://normativa.colpensiones.gov.co/colpens/docs/ley_0797_2003.htm), [Ley 2010 of 2019, art. 42 (art. 383 table)](https://normograma.dian.gov.co/dian/compilacion/docs/ley_2010_2019.htm), [Ley 2277 of 2022 (790 UVT exempt cap)](https://normograma.dian.gov.co/dian/compilacion/docs/ley_2277_2022.htm); 2026 UVT of 52,374 pesos (DIAN resolution 000238); Ley 2381 of 2024 only applies from 1 Apr 2027 (checked 15 Oct 2026).

### [Brutto Netto Rechner 2026: Germany net salary calculator](https://kristools.com/calculator/germany-net-salary-calculator)

**The calculation**
Lohnsteuer is computed on annualised pay using the 2026 Programmablaufplan (PAP) published by the Federal Finance Ministry: deduct the €1,230 employee allowance, the €36 lump sum, €4,260 in class II and the Vorsorgepauschale (pension share plus health and care share; the unemployment share, new in 2026, is added only if unemployment, health and care stay under €1,900 a year), then apply the § 32a EStG tariff (basic allowance €12,348). Class III uses splitting; classes V and VI use their own method. Child allowances only reduce the Soli and church tax. The 5.5% Soli applies only above €20,350 of annual tax (€40,700 in class III), with a phase-in zone. Contributions use the 2026 ceilings: €8,450 a month for pension and unemployment, €5,812.50 for health and care.

**Sources and dates:** [BMF PAP 2026 (XML pseudocode, version of 23/10/2025)](https://www.bmf-steuerrechner.de/interface/pseudocodes.xhtml); [§ 32a EStG, tariff from 2026](https://www.gesetze-im-internet.de/estg/__32a.html); [Deutsche Rentenversicherung, 2026 values](https://www.deutsche-rentenversicherung.de/DRV/DE/Experten/Zahlen-und-Fakten/Werte-der-Rentenversicherung/werte-der-rentenversicherung_node.html); [Federal Ministry of Health, 2026 health contributions](https://www.bundesgesundheitsministerium.de/beitraege). Values in force from 01/01/2026 (checked on 15/10/2026).

### [Kündigungsfrist Rechner: Germany notice period calculator](https://kristools.com/calculator/germany-notice-period-calculator)

**The calculation**
The period runs from the day after the letter is received (Zugang), under §§ 187 and 188 BGB. For 4 weeks, the letter must arrive at least 28 days before the 15th or the last day of the month: to end on 31 October it must arrive by 3 October. A notice period in months expires on the same day of the month and then runs to the month end: to end on 31 December with 3 months, the letter must arrive by 30 September. Length of service is measured on the receipt date. During agreed probation (at most 6 months), employment ends 14 days after receipt, on any day. A longer contractual or collective notice replaces the statutory one. Weekends and holidays do not move the end date.

**Sources and dates:** [§ 622 BGB, notice periods](https://www.gesetze-im-internet.de/bgb/__622.html); [§ 188 BGB, end of periods](https://www.gesetze-im-internet.de/bgb/__188.html); [§ 4 KSchG, 3-week deadline](https://www.gesetze-im-internet.de/kschg/__4.html); [§ 623 BGB, written form](https://www.gesetze-im-internet.de/bgb/__623.html). Law in force on 15/10/2026 (checked on 15/10/2026).

### [Calcolo stipendio netto: Italy net salary calculator 2026](https://kristools.com/calculator/italy-net-salary-calculator)

**Calculation steps**

- **INPS**: 9.19% of the RAL, plus 1% above €56,224 (2026 threshold), capped at €122,295 for people insured since 1996.
- **Gross IRPEF** on taxable income (RAL − INPS): 23%, 33%, then 43%. The second band rate fell from 35% to 33% on 01/01/2026.
- **Employment credit**: €1,955 up to €15,000, then tapering to zero at €50,000, plus €65 between €25,001 and €35,000.
- **Tax wedge cut**: a tax-free sum of 7.1%, 5.3% or 4.8% of pay for income up to €20,000, or an extra €1,000 credit between €20,000 and €32,000, tapering to €40,000. Trattamento integrativo of €1,200 up to €15,000.
- **Regional and municipal surtaxes** as a % of taxable income.

**Sources and dates:** Law 199/2025, art. 1(3), in force from 01/01/2026 ([Agenzia delle Entrate, IRPEF rates and calculation](https://www.agenziaentrate.gov.it/portale/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef)); [INPS, 2026 values (circular no. 6 of 30/01/2026)](https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.02.lavoratori-dipendenti-limite-minimo-di-retribuzione-giornaliera-2026.html); [730/2026 instructions, table 6](https://infoprecompilata.agenziaentrate.gov.it/portale/documents/d/guest/730_istruzioni_2026.pdf); [circular 4/E of 16/05/2025 (tax wedge, Law 207/2024)](https://www.agenziaentrate.gov.it/portale/documents/20143/8410823/Circolare+lavoro+dipendente+LB2025+DD+IRPEF+n.+4+del+16+maggio+2025.pdf/36979eaa-9fc5-a4ec-a7aa-136497c53f91) (checked on 15/10/2026).

### [Calcolo TFR: Italy severance pay (TFR) calculator](https://kristools.com/calculator/italy-severance-pay)

**The formula**

- **Yearly accrual** = pay for the year × months worked ÷ 12 ÷ 13.5, minus 0.50% of that pay (art. 3 of Law 297/1982). A month counts if it includes at least 15 working days.
- **Revaluation**: the TFR held at the previous 31 December is multiplied by the year's ISTAT coefficient (1.5% + 75% of the December-to-December rise in the FOI index). The current year's accrual is not revalued.
- **Substitute tax**: 17% of each revaluation since 2015 (11% before), withheld every year.
- **Separate taxation** (art. 19 TUIR): reference income = TFR excluding revaluation ÷ years of service × 12; the 2026 IRPEF scale (23% up to €28,000, 33% up to €50,000, 43% above) gives an average rate, then applied to the TFR excluding revaluation.

**Sources and dates:** art. 2120 of the Italian Civil Code and art. 19 TUIR (cited in text); ISTAT coefficients up to August 2026 (3.710988%), FOI index published by [ISTAT, price index for monetary revaluations](https://www.istat.it/notizia/indice-dei-prezzi-per-le-rivalutazioni-monetarie/); 2026 IRPEF scale from Law 199/2025, art. 1(3), in force from 01/01/2026, [Agenzia delle Entrate, IRPEF rates and calculation](https://www.agenziaentrate.gov.it/portale/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef) (checked on 15/10/2026).

### [Aguinaldo calculator Mexico 2026: prorated bonus and ISR](https://kristools.com/calculator/aguinaldo-calculator-mexico)

**Formula**

- Aguinaldo = daily wage × aguinaldo days × (days worked in the year ÷ 365 or 366).
- Tax-free part = min(aguinaldo; 30 × daily UMA) (art. 93 fr. XIV LISR).
- ISR = ISR(monthly salary + taxable part) − ISR(monthly salary), using the monthly art. 96 LISR table.

**Sources and dates:** [2026 UMA, INEGI (DOF, 09/01/2026, in force 01/02/2026)](https://dof.gob.mx/nota_detalle.php?codigo=5778072&fecha=09/01/2026); [monthly table, Annex 8 of the 2026 RMF (DOF, 28/12/2025)](https://www.sat.gob.mx/minisitio/NormatividadRMFyRGCE/documentos2026/rmf/anexos/Anexo-8-RMF-2026_DOF-28122025.pdf). Art. 87 LFT and art. 93 fr. XIV LISR cited in text; no reform raising the aguinaldo to 30 days had been published in the DOF by 15/10/2026 (checked on 15/10/2026).

### [Finiquito calculator Mexico: severance and liquidación](https://kristools.com/calculator/finiquito-calculator-mexico)

**Formulas**

- Vacation (art. 76 LFT, since 2023): 12 days in year 1, +2 a year up to 20 in year 5, then +2 per 5-year block (22 from year 6 to 10). Owed = current year's entitlement × fraction of year, + untaken days from completed years; 25% premium (art. 80).
- Aguinaldo = daily wage × 15 × days worked in the year ÷ 365.
- Seniority premium (art. 162) = 12 days × wage capped at 2 minimum wages × years: owed on dismissal, and on resignation from 15 years.
- Unjustified dismissal: 90 days of integrated wage (arts. 48 and 50) and, on a separate line, 20 days per year (art. 50 fr. II), owed only if the employer refuses reinstatement (art. 49).

**Sources and dates:** [decree amending arts. 76 and 78 LFT (DOF, 27/12/2022, in force 01/01/2023)](https://sidof.segob.gob.mx/notas/docFuente/5675889); [2026 minimum wages, CONASAMI (DOF, 09/12/2025)](https://dof.gob.mx/nota_detalle.php?codigo=5775534&fecha=9/12/2025). Arts. 48, 49, 50, 80, 84, 87, 162 and 485-486 LFT cited in text, as the Chamber of Deputies website could not be reached during the check (checked on 15/10/2026).

### [Sueldo neto ISR: Mexico net salary calculator 2026](https://kristools.com/calculator/mexico-net-salary-calculator)

**Formula**

- **ISR** = fixed fee + (gross − lower limit) × bracket rate (monthly or 15-day table in Annex 8 of the 2026 RMF).
- **Subsidy** = monthly UMA 3,566.22 × 15.02% = MXN 535.65 a month (264.30 biweekly), if monthly income does not exceed MXN 11,492.66. It only reduces ISR and is never paid out in cash.
- **IMSS** = contribution base salary (SBC) × 2.375% + 0.40% of the part above 3 UMA. SBC = daily wage × integration factor (1.0493 with a 15-day aguinaldo and a 25% premium on 12 vacation days), capped at 25 UMA.

**Sources and dates:** [Annex 8 of the 2026 RMF (DOF, 28/12/2025)](https://www.sat.gob.mx/minisitio/NormatividadRMFyRGCE/documentos2026/rmf/anexos/Anexo-8-RMF-2026_DOF-28122025.pdf); [employment subsidy decree (DOF, 31/12/2025, in force 01/01/2026)](https://dof.gob.mx/nota_detalle.php?codigo=5777649&fecha=31/12/2025); [2026 UMA (DOF, 09/01/2026, in force 01/02/2026)](https://dof.gob.mx/nota_detalle.php?codigo=5778072&fecha=09/01/2026); [2026 minimum wages (DOF, 09/12/2025)](https://dof.gob.mx/nota_detalle.php?codigo=5775534&fecha=9/12/2025); [IMSS, financing scheme by insurance branch (table A.3)](https://www.imss.gob.mx/sites/all/statics/pdf/informes/20222023/15-anexos.pdf). Art. 96 LISR and art. 36 LSS cited in text (checked on 15/10/2026).

### [Peru CTS calculator 2026: November deposit amount](https://kristools.com/calculator/peru-cts-calculator)

**Formula**
CTS = (computable pay ÷ 12 × full months) + (computable pay ÷ 360 × days). Computable pay is April's (May deposit, November-April half-year) or October's (November deposit, May-October half-year). It includes salary, the family allowance (10% of the minimum wage, RMV, if the employee has dependent children), regular pay and one sixth of the half-year gratificación.

**Sources and dates:** [MTPE CTS guide (D.S. 001-97-TR and D.S. 004-97-TR)](https://cdn.www.gob.pe/uploads/document/file/8050277/6757898-guia_compensacion_tiempo_servicios.pdf), [D.S. 015-2026-TR: RMV of 1,230 soles from 1 Oct 2026](https://busquedas.elperuano.pe/dispositivo/EX/2559163-1); family allowance of 10% of the RMV under Ley 25129, cited without link (checked 15 Oct 2026).

### [Sueldo neto calculator: net pay in Spain after IRPF 2026](https://kristools.com/calculator/net-pay-in-spain)

**Sources and dates:** 2026 contributions: [Orden PJC/297/2026, arts. 16, 17 and 33](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-7296) (effective 01/01/2026, maximum base €5,101.20); withholding: [AEAT 2026 withholding rate algorithm](https://sede.agenciatributaria.gob.es/static_files/Sede/Programas_ayuda/Retenciones/2026/Algoritmo%20Retenciones-2026_10sept.pdf) (version in force since 10/09/2026, whose only change concerns La Palma); control example: [AEAT note on 2026 withholding](https://sede.agenciatributaria.gob.es/static_files/common/internet/dep/aplicaciones/modelos/rw/retenciones2026.pdf) (checked on 15/10/2026).

### [Calculadora indemnización despido: severance pay in Spain](https://kristools.com/calculator/severance-pay-in-spain)

**The formula**
Daily pay = gross annual salary (bonuses and extra payments included) ÷ 365. Severance = daily pay × days per year × years of service. Service is counted in months, a started month counting in full under court practice. For contracts signed before 12/02/2012 (DT 11ª), months up to 11/02/2012 count at 45 days a year and later months at 33. The total is capped at 720 days unless the pre-2012 period alone already exceeds 720 days, in which case that amount is the cap, up to 42 monthly salaries.

**Sources and dates:** [Estatuto de los Trabajadores, consolidated text in the BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430): art. 56.1, art. 53.1.b, art. 49.1.c and transitional provision 11ª (checked on 15/10/2026).

### [UK Take Home Pay Calculator 2026/27: Salary After Tax](https://kristools.com/calculator/uk-take-home-pay-calculator)

**Calculation**

- **Income tax**: taxable income = salary − Personal Allowance (£12,570, cut by £1 for every £2 above £100,000 and nil at £125,140). The first £37,700 is taxed at 20%, up to £125,140 at 40%, then 45%. Scotland uses 19%, 20%, 21%, 42%, 45% and 48%.
- **National Insurance** (Class 1): 8% between £12,570 and £50,270, 2% above.
- **Student loan**: 9% above the plan threshold (Plan 1: £26,900, Plan 2: £29,385, Plan 4: £33,795, Plan 5: £25,000), and 6% above £21,000 for a postgraduate loan.
- **Pension**: salary sacrifice comes off before tax, NI and student loan; a net pay arrangement before tax only; with relief at source you pay 80% from net pay and the government adds 20%.

**Sources and dates:** [GOV.UK, Rates and thresholds for employers 2026 to 2027](https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027) (PAYE rates for England, Northern Ireland, Wales and Scotland, NI and student loan thresholds, applying from 06/04/2026 to 05/04/2027, checked on 15/10/2026).

### [PTU calculator Mexico 2026: employee profit sharing](https://kristools.com/calculator/ptu-calculator-mexico)

**Formula**

- Amount to distribute = taxable income × 10% (Sexta Comisión Nacional resolution, DOF of 18 September 2020).
- Days share = (amount ÷ 2) × employee's days ÷ all employees' days.
- Wages share = (amount ÷ 2) × employee's wages ÷ all employees' wages. The wage is the cash daily rate, without overtime (art. 124).
- Cap = the higher of 3 months of wages (90 days under the STPS guide) and the average of the last 3 years (art. 127 sec. VIII).

**Sources (checked 23 October 2026):** [Ley Federal del Trabajo, arts. 117 to 131](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf); [DOF of 24 December 2024 (current art. 127)](https://dof.gob.mx/nota_detalle.php?codigo=5746132&fecha=24/12/2024); [resolution of 18 September 2020 (10%)](https://sidof.segob.gob.mx/notas/docFuente/5600763); 2026 UMA, DOF of 9 January 2026; [2026 monthly ISR table, RMF Annex 8](https://www.sat.gob.mx/minisitio/NormatividadRMFyRGCE/documentos2026/rmf/anexos/Anexo-8-RMF-2026_DOF-28122025.pdf). Exemption: art. 93 sec. XIV LISR.

### [Pendlerpauschale calculator for Germany: 38 cents per km](https://kristools.com/calculator/pendlerpauschale-calculator)

**Calculation**

- Allowance = full kilometres of the one-way trip (shortest road route) × €0.38 × days you travel to your regular workplace.
- In 2025: €0.30 for the first 20 km, €0.38 from the 21st km.
- Capped at €4,500 a year, except with your own car or a car made available to you. By public transport, higher actual ticket costs count instead.
- Tax effect: total work-related expenses (Werbungskosten) minus the €1,230 employee lump sum (Arbeitnehmer-Pauschbetrag).

**Sources and dates:** [§ 9 EStG (Entfernungspauschale)](https://www.gesetze-im-internet.de/estg/__9.html); [§ 9a EStG (Arbeitnehmer-Pauschbetrag)](https://www.gesetze-im-internet.de/estg/__9a.html); [BGBl. 2024 I No. 449, § 32a EStG tax scale for 2025 and 2026](https://www.recht.bund.de/bgbl/1/2024/449/regelungstext.pdf?__blob=publicationFile&v=1); [Bundestag bill 21/1974 (Steueränderungsgesetz 2025)](https://dserver.bundestag.de/btd/21/019/2101974.pdf); [§ 5 BRKG (Wegstreckenentschädigung, business trips)](https://www.gesetze-im-internet.de/brkg_2005/__5.html) (checked 9 November 2026; § 9 EStG and § 5 BRKG re-read 11 November 2026).

### [Argentina aguinaldo calculator: SAC gross, net and due dates](https://kristools.com/calculator/argentina-aguinaldo-calculator)

**Formula**

- Gross SAC = highest gross monthly salary of the half-year ÷ 2 × days worked ÷ days in the half-year (Law 23,041, Decree 1078/84).
- The highest salary counts “all items”: base pay, overtime, commissions and pay-related bonuses.
- Employee contributions: 11% pension (SIPA), 3% PAMI (Law 19,032) and 3% health insurance (obra social), on a base capped at 50% of the monthly cap for a full half-year, or cap ÷ 360 × days worked for a prorated SAC.
- Due dates: 30 June and 18 December (art. 122 of the Employment Contract Law, as worded by Law 27,073). For the second one, the employer estimates the December salary and settles any difference with the December pay. When you leave, the half-year share is paid with the final settlement (art. 123).

**Sources and dates:** [Employment Contract Law 20,744, arts. 121 to 123 (InfoLEG)](https://servicios.infoleg.gob.ar/infolegInternet/anexos/25000-29999/25552/texact.htm); [Decree 1078/84 (InfoLEG)](https://servicios.infoleg.gob.ar/infolegInternet/anexos/105000-109999/105143/norma.htm); [Labour ministry, “Salario” page (calculation, due dates, contributions)](https://www.argentina.gob.ar/trabajo/buscastrabajo/conocetusderechos/salario); [ANSES Resolution 304/2026, art. 3 (November 2026 cap)](https://www.argentina.gob.ar/normativa/nacional/norma-431696/texto); [ARCA, LSD guide No. 31 (contribution caps on the SAC)](https://www.afip.gob.ar/librodesueldosdigital/documentos/nuevos/g31-topes-lsd.pdf) (checked 21 November 2026).

### [Christmas bonus calculator Germany: net Weihnachtsgeld](https://kristools.com/calculator/germany-christmas-bonus-calculator)

**How it is calculated**

- Expected annual salary without the bonus: gross already earned from January to the payment month, plus the monthly salary × the remaining months (§ 39b(3) EStG).
- Annual wage tax on that salary, then on that salary plus the bonus, using the BMF’s official 2026 wage tax program; the difference is withheld from the bonus.
- Solidarity surcharge: 5.5% of that difference if the annual wage tax including the bonus, after child allowances, exceeds €20,350 (€40,700 in class III). Church tax: 8% in Bavaria and Baden-Württemberg, 9% elsewhere, without child allowances.
- Employee contributions (pension 9.3%, unemployment 1.3%, health 7.3% plus half the Zusatzbeitrag, long-term care 1.8% or 2.4% if childless, other rates in Saxony) only on the part of the bonus below the remaining ceiling: monthly ceiling (€8,450 for pension and unemployment, €5,812.50 for health and care) × months from January to payment, minus gross already assessed (§ 23a SGB IV).

**Sources and dates:** [BMF, Lohnsteuer-Handbuch 2026, § 39b EStG and R 39b.2 LStR](https://ao.bundesfinanzministerium.de/lsth/2026/A-Einkommensteuergesetz/VI-Steuererhebung-36-47/2-Steuerabzug-vom-Arbeitslohn-Lohnsteuer-38-42g/Paragraf-39b/inhalt.html); [BMF, 2026 wage tax calculation programs (12 November 2025)](https://www.bundesfinanzministerium.de/Content/DE/Downloads/Steuern/Steuerarten/Lohnsteuer/Programmablaufplan/2025-11-12-PAP-2026.html); [§ 23a SGB IV (one-off payments)](https://www.gesetze-im-internet.de/sgb_4/__23a.html); [Federal Ministry of Health, 2026 health insurance contributions](https://www.bundesgesundheitsministerium.de/beitraege); [Federal Labour Court, judgment 10 AZR 116/22](https://www.bundesarbeitsgericht.de/entscheidung/10-azr-116-22/) (checked 21 November 2026).

### [Germany sick pay calculator: Krankengeld after 6 weeks](https://kristools.com/calculator/germany-sick-pay-calculator)

**Method**

- Weeks 1 to 6: the employer keeps paying 100% of the salary for your regular hours, overtime excluded (§ 3 and § 4 EntgFG), once you have worked there for 4 weeks without a break.
- From day 43: Krankengeld = 70% of daily reference pay (Regelentgelt: monthly gross ÷ 30, plus 1/360 of one-off payments from the last 12 months), capped at 90% of daily net pay and at daily net pay itself. Reference pay is capped at €5,812.50 ÷ 30 = €193.75 a day in 2026, hence at most €135.63 gross.
- Deductions: pension 9.3%, unemployment 1.3% and long-term care 1.8% of the Krankengeld; a childless surcharge of 0.6% or a reduction of 0.25% per child from the 2nd, both on 80% of reference pay. No health insurance contribution.
- A full calendar month counts as 30 days. For the same illness, at most 78 weeks within 3 years, continued-pay weeks included.

**Sources and dates:** [§ 3 EntgFG (6 weeks, 4 weeks of employment)](https://www.gesetze-im-internet.de/entgfg/__3.html); [§ 47 SGB V (amount of Krankengeld)](https://www.gesetze-im-internet.de/sgb_5/__47.html); [§ 48 SGB V (78 weeks)](https://www.gesetze-im-internet.de/sgb_5/__48.html); [Federal Ministry of Health, 2026 ceiling and Zusatzbeitrag](https://www.bundesgesundheitsministerium.de/beitraege); [Deutsche Rentenversicherung, 2026 contribution rates](https://www.deutsche-rentenversicherung.de/DRV/DE/Experten/Arbeitgeber-und-Steuerberater/summa-summarum/Lexikon/B/beitragssatz.html); also § 4 EntgFG, § 49 and § 224 SGB V, § 170 SGB VI, § 347 SGB III, § 57 and § 59 SGB XI, § 32b EStG on gesetze-im-internet.de (checked 21 November 2026).

### [France fuel allowance: eligibility, amount and deadline](https://kristools.com/calculator/france-fuel-allowance)

**Sources and dates:** [decree no. 2026-959 (Legifrance)](https://www.legifrance.gouv.fr/eli/decret/2026/10/15/ECOE2626788D/jo/texte), [order of 23 October 2026 (Legifrance)](https://www.legifrance.gouv.fr/eli/arrete/2026/10/23/ECOE2628252A/jo/texte), [impots.gouv.fr](https://www.impots.gouv.fr/actualite/extension-de-laide-de-100-eu-pour-les-travailleurs-grands-rouleurs), [official simulator](https://www.impots.gouv.fr/simulateur-aide-carburant-grands-rouleurs), [service-public.fr](https://www.service-public.gouv.fr/particuliers/actualites/A18903) (checked on 28 November 2026)

### [Termination letter Germany: Kündigung template and dates](https://kristools.com/calculator/germany-termination-letter)

**Sources and dates:** [§ 573c BGB](https://www.gesetze-im-internet.de/bgb/__573c.html); [BGH, press release 65/2005](https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2005/2005065.html); [§ 309 BGB](https://www.gesetze-im-internet.de/bgb/__309.html); [§ 312k BGB](https://www.gesetze-im-internet.de/bgb/__312k.html); [§ 56 TKG](https://www.gesetze-im-internet.de/tkg_2021/__56.html); also read on gesetze-im-internet.de: § 188 and § 568 BGB, § 11 and § 40 VVG, § 20 StromGVV and GasGVV, § 41 EnWG (checked on 28/11/2026).

### [Cancellation letter in France: lease, internet, insurance](https://kristools.com/calculator/cancellation-letter-in-france)

**Sources and dates:** [tenant notice (service-public.fr)](https://www.service-public.gouv.fr/particuliers/vosdroits/F1168), [consumer code, art. L224-39 (Legifrance)](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032226641), [cancelling home insurance (service-public.fr)](https://www.service-public.gouv.fr/particuliers/vosdroits/F19083), [law no. 2019-733 (Legifrance)](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000038766567), [three-click cancellation (service-public.fr)](https://www.service-public.gouv.fr/particuliers/actualites/A16599) (checked on 28 November 2026)

## Money and taxes (35 tools)

### [DCA Calculator: Dollar Cost Averaging for Stocks & Crypto](https://kristools.com/calculator/dca-calculator)

**Sources and dates:** Livret A rate raised to 1.7% on August 1, 2026 ([French Ministry of the Economy and Finance press release](https://presse.economie.gouv.fr/epargne-reglementee-le-livret-a-passe-a-17-et-le-lep-se-maintient-a-25-a-compter-du-1er-aout-2026/)) (checked 10/14/2026)

### [French Income Tax Calculator (impôt sur le revenu)](https://kristools.com/calculator/french-income-tax-calculator)

**How the tool calculates**

- **Tax shares**: 1 for a single person, 2 for a married or PACS couple, +0.5 for each of the first two children and +1 from the third child.
- **Taxable income** = declared income − flat 10% allowance for work expenses, at least €509 and at most €14,555 per person (for a couple, the tool splits the income entered equally between the two declarants).
- **Family quotient** = taxable income ÷ number of shares.
- **Progressive scale** applied to the quotient, band by band: 0% up to €11,600, 11% up to €29,579, 30% up to €84,577, 41% up to €181,917 and 45% above.
- **Tax** = tax for one share × number of shares, rounded to the euro. The benefit from children is capped at €1,807 per half-share, then the décote (€897 for a single person, €1,483 for a couple, minus 45.25% of gross tax) reduces tax for low-tax households. The marginal rate is that of the highest band reached; the average rate is tax ÷ declared income.

**Sources and dates:** 2026 scale on 2025 income, set by [France's 2026 Finance Act](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000053508155) (bands raised by 0.9%), [service-public.gouv.fr page on the income tax scale](https://www.service-public.gouv.fr/particuliers/vosdroits/F1419) checked by the administration on 15/04/2026 (family quotient cap: €1,807 per half-share); décote: [service-public.gouv.fr page on the décote](https://www.service-public.gouv.fr/particuliers/vosdroits/F34328) checked on 15/04/2026; 10% allowance: [BOI-BAREME-000035](https://bofip.impots.gouv.fr/bofip/10855-PGP.html/identifiant=BOI-BAREME-000035-20260217), § 70, BOFiP of 17/02/2026 (checked 14/10/2026).

### [French Inflation Calculator: Purchasing Power Over Time](https://kristools.com/calculator/french-inflation-calculator)

**The formula**
Final value = amount × (1 + istart) × (1 + istart+1) × … × (1 + iend), where i is each year's annual average inflation. Cumulative inflation = (final value − amount) ÷ amount. Both the start-year and end-year rates are applied, so the result compares the beginning of the start year with the end of the end year. If you enter the years in reverse, the tool puts them back in chronological order.

**Sources and dates:** 2000 to 2025 rates: INSEE, "[L'essentiel sur... l'inflation](https://www.insee.fr/fr/statistiques/4268033)", annual average change in the consumer price index, all households, France excluding Mayotte (published 23/03/2026); 2025: +0.9% after +2.0% in 2024 (INSEE, [Informations rapides no. 8, 15/01/2026](https://www.insee.fr/fr/statistiques/8726461)). 1990 to 1999 rates: indicative, not verified (checked 14/10/2026).

### [French VAT Calculator: Net to Gross and Gross to Net](https://kristools.com/calculator/french-vat-calculator)

**The formulas**

- **Net to gross**: VAT = net × rate ÷ 100, then gross = net × (1 + rate ÷ 100).
- **Gross to net**: net = gross ÷ (1 + rate ÷ 100), then VAT = gross − net.Taking 20% off a VAT-inclusive price is a common mistake: 120 × 0.80 = 96, whereas the net price is 120 ÷ 1.20 = 100. The VAT inside a gross price equals gross × rate ÷ (100 + rate), one sixth of the price at 20%.

**Sources and dates:** rates set by [articles 278 et seq. of the French General Tax Code](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000026950057), as summarised by the French economy ministry ([business VAT guide](https://www.economie.gouv.fr/entreprises/gerer-sa-fiscalite-et-ses-impots/autres-impots-et-taxes/entreprises-ce-que-vous-devez-savoir-sur-la-tva) updated 15/01/2026); 2.1% and 10% rates for medicines: [official business portal sheet F23567](https://entreprendre.service-public.gouv.fr/vosdroits/F23567) (checked 18/06/2025); 5.5% rate on electricity and gas standing charges abolished by the 2025 Finance Act, effective 01/08/2025 (economy ministry); 8.5% overseas rate: [French tax administration website](https://www.impots.gouv.fr/professionnel/questions/quels-sont-les-differents-taux-de-tva-applicables-dans-les-dom) (checked on 14/10/2026).

### [401k and Roth IRA Calculator for US Retirement](https://kristools.com/calculator/401k-and-roth-ira-calculator)

**Year-by-year calculation**

- Employee deferral = min(salary × contribution rate, IRS limit).
- Match = salary × match cap × match rate (for example 50% up to 6% of salary).
- Balance = (balance + deferrals + match + IRA) × (1 + return); salary then grows 3% a year.
- Traditional net = final balance × (1 − retirement bracket). Roth net = employee and IRA contributions compounded after current tax (× (1 − current bracket)) + match and existing balance compounded × (1 − retirement bracket).
- Monthly income = balance × 4% / 12 (4% rule).

**Sources and dates:** 401(k) and IRA limits for tax year 2026, [IRS news release IR-2025-111 of 13 November 2025](https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500) and [Notice 2025-67](https://www.irs.gov/pub/irs-drop/n-25-67.pdf) (checked 14/10/2026).

### [US Bill Splitter & Tip Calculator: Pre or Post-Tax](https://kristools.com/calculator/us-bill-splitter)

**Calculation**

- Tax = subtotal × sales tax rate.

- Tip = subtotal × tip % (default, "pre-tax"), or (subtotal + tax) × tip % if you choose to tip on the tax-included amount.

- Total = subtotal + tax + tip, then divided by the number of diners. Four roundings are offered: to the cent, tip rounded up to the next dollar, total rounded up to the next dollar, or each person's share rounded up to the next dollar; the difference goes to the tip. Example for three with a $84.50 subtotal, 8.25% tax and an 18% tip on the pre-tax amount: $106.68 to the cent, $107.47 with the tip rounded, $107 with the total rounded, $108 with each share rounded ($36 each). In itemized mode, a rounded tip or total is applied before the pro-rata split, and per-person rounding applies to each diner's total.

- "Itemized bill" mode: each dish is assigned to Alice, Bob, Charlie or shared by all three; tax and tip are split in proportion to what each person ordered.

**Sources and dates:** [New York State, Publication 718](https://www.tax.ny.gov/pdf/publications/sales/pub718.pdf) (combined rate of 8 7/8% for New York City, effective 01/03/2025); [CDTFA, Sales and Use Tax Rates](https://www.cdtfa.ca.gov/taxes-and-fees/sales-use-tax-rates.htm) (California statewide base rate: 7.25%) (checked 14/10/2026)

### [US HSA vs FSA Calculator: Tax Savings on Health Costs](https://kristools.com/calculator/us-hsa-vs-fsa-calculator)

**The calculation**

- Savings rate = federal rate + state rate + 7.65% (FICA, when paid through payroll).
- HSA gain = capped HSA contribution × rate; FSA gain = capped FSA contribution × rate − FSA forfeited.
- FSA forfeited = FSA contribution − planned medical spending − $680 carryover, if positive.
- Projection: the HSA contribution invested each year at your chosen return, tax-free, against a brokerage account funded with the same contribution after tax and with its return cut by 15%.

**Sources and dates:** [IRS, Rev. Proc. 2025-19](https://www.irs.gov/pub/irs-drop/rp-25-19.pdf): HSA limits of $4,400 and $8,750 for calendar year 2026; [IRS, Rev. Proc. 2025-32](https://www.irs.gov/pub/irs-drop/rp-25-32.pdf): $3,400 health FSA limit and $680 carryover for tax years beginning in 2026; [IRS, Publication 969](https://www.irs.gov/publications/p969): $1,000 catch-up from age 55, grace period or carryover at the plan's choice, limited-purpose FSA (checked 14/10/2026).

### [PEA vs Standard Brokerage (CTO) Tax Optimizer](https://kristools.com/calculator/pea-vs-standard-brokerage)

**Sources and dates:** social levies raised from 17.2% to 18.6% on 1 January 2026 by [article 12 of the 2026 social security financing act](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000053226452) (higher CSG), giving a 31.4% flat tax; PEA income tax exemption after 5 years, €150,000 cap and social levies at the rate in force on the withdrawal date, per the [impots.gouv.fr page on life insurance and the PEA](https://www.impots.gouv.fr/particulier/lassurance-vie-et-le-pea-0) updated on 8 April 2026 (checked on 14/10/2026).

### [US Multistate Tax Calculator for Remote Workers](https://kristools.com/calculator/us-multistate-tax-calculator)

**How the tool calculates**

- **Employer-state share** = wages × days worked on site ÷ 240 days (fixed year). If the convenience rule applies and you live in another state, the share becomes 100%.
- **Employer-state tax** = taxable share × that state's rate.
- **Home-state tax** = total wages × your state's rate, minus a credit equal to the lower of the tax paid to the other state and your home-state tax on the same share of wages.

**Sources and dates:** North Carolina (3.99%, [NCDOR](https://www.ncdor.gov/taxes-forms/individual-income-tax/tax-rate-schedules)) and Georgia (4.99%, [Georgia DOR](https://dor.georgia.gov/taxes/important-tax-updates), HB 463) rates effective 01/01/2026; New York 10.9% top rate ([tax.ny.gov](https://www.tax.ny.gov/forms/current-forms/it/it201i.htm)); other rates in the tool are indicative and unverified (checked on 14/10/2026).

### [US Expat Tax Optimizer (FEIE Form 2555 vs FTC Form 1116)](https://kristools.com/calculator/us-expat-tax-optimizer)

**Sources and dates:** $132,900 FEIE limit for 2026, IRS release [IR-2025-103](https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill) of 09/10/2025 ([Rev. Proc. 2025-32](https://www.irs.gov/pub/irs-drop/rp-25-32.pdf)); 16% housing base under [section 911 of the Internal Revenue Code](https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapN-partIII-subpartB-sec911.htm); effective 01/01/2026 (checked on 14/10/2026).

### [US 529 College Savings Calculator and Roth IRA Rollover](https://kristools.com/calculator/us-529-college-savings-calculator)

**How the tool calculates**

- **529 balance**: starting amount and monthly contribution compounded monthly at the annual return ÷ 12.
- **State tax saving** = annual contributions × state rate × number of years (the starting amount is not counted).
- **Taxable account benchmark**: the same savings compounded at 82% of the return, to reflect tax on dividends and gains.
- **Leftover** = balance − education costs; up to $35,000 is shown as transferable to the Roth IRA and the rest as a non-qualified withdrawal.

**Sources and dates:** 529-to-Roth IRA rollover under the SECURE 2.0 Act for distributions after 31/12/2023 ($35,000 lifetime cap, annual IRA limit, 15-year account, last-five-years exclusion), per [IRS Publication 590-A](https://www.irs.gov/publications/p590a) and [Topic 313](https://www.irs.gov/taxtopics/tc313); $7,500 IRA limit for 2026, IRS release [IR-2025-111](https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500) of 13/11/2025 (checked on 14/10/2026).

### [US Estate Tax Calculator: Gift Tax and Lifetime Exemption](https://kristools.com/calculator/us-estate-tax-calculator)

**How the tool calculates**

- **Remaining exemption** = $15M ($30M for a couple) − taxable gifts already reported on Form 709.
- **Annual gifts** = amount per recipient, capped at $19,000 ($38,000 for a couple), × number of recipients.
- **Projected estate**: each year, (estate − gifts) × (1 + growth).
- **Tax** = (projected estate − remaining exemption) × 40%.

**Sources and dates:** $15M exemption and $19,000 annual exclusion for 2026, IRS release [IR-2025-103](https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill) of 09/10/2025 ([Rev. Proc. 2025-32](https://www.irs.gov/pub/irs-drop/rp-25-32.pdf)); exemption made permanent and indexed by the OBBBA ([P.L. 119-21](https://www.govinfo.gov/app/details/PLAW-119publ21) of 04/07/2025), effective 01/01/2026 (checked on 14/10/2026).

### [US Qualified Opportunity Zone (QOZ §1400Z-2) Tax Simulator](https://kristools.com/calculator/us-qualified-opportunity-zone)

**How the tool calculates**

- **Combined rate** = federal rate (23.8% by default: 20% + 3.8% NIIT) + state rate.
- **QOF**: the whole gain is invested and compounds at the fund's return; after 10 years or more the fund's appreciation is untaxed, otherwise it is taxed at the combined rate. The tax on the deferred gain (gain × combined rate) is then deducted.
- **Regular portfolio**: the gain is taxed first, the remainder compounds at the return minus 1.5 points (annual tax drag), and the profit is taxed on exit.

**Sources and dates:** [section 1400Z-2 of the Internal Revenue Code](https://uscode.house.gov/view.xhtml?req=(title:26+section:1400z-2+edition:prelim)); reform by the OBBBA ([P.L. 119-21](https://www.govinfo.gov/app/details/PLAW-119publ21) of 04/07/2025) and IRS transitional guidance ([Notice 2026-40](https://www.irs.gov/pub/irs-drop/n-26-40.pdf)) for investments from 01/01/2027; 20% rate and 3.8% NIIT (IRS [Topic 409](https://www.irs.gov/taxtopics/tc409) and [NIIT page](https://www.irs.gov/individuals/net-investment-income-tax)) (checked on 14/10/2026).

### [Home Office Tax Deduction Calculator: Actual Expenses](https://kristools.com/calculator/home-office-tax-deduction-calculator)

**Formula**

- Share = (office area ÷ home area) × (days worked from home per week ÷ 5).
- Actual costs = (rent or loan interest + electricity + heating + home insurance) × share + internet × 50% + annual equipment depreciation.
- Flat rate = days per week × 45 weeks × €2.70, capped at €626.40.
- Tax saving = amount used × marginal rate.

**Sources and dates:** impots.gouv.fr, [home-working expenses incurred in 2025](https://www.impots.gouv.fr/particulier/questions/comment-declarer-mes-frais-engages-au-titre-du-teletravail-domicile-en-2020) (€2.70 per day, €59.40 per month, €626.40 per year); impots.gouv.fr, [10% standard deduction](https://www.impots.gouv.fr/particulier/questions/comment-puis-je-beneficier-de-la-deduction-forfaitaire-de-10) (minimum €509, maximum €14,555, 2025 income); [impots.gouv.fr telework fact sheet](https://www.impots.gouv.fr/sites/default/files/media/1_metier/1_particulier/EV/1_declarer/140_frais_professionnels/nid_14089_faq_frais_teletravail.pdf), citing [BOI-RSA-BASE-30-50-30-30](https://bofip.impots.gouv.fr/bofip/7671-PGP.html/identifiant=BOI-RSA-BASE-30-50-30-30-20170621) for the floor-space and time pro-rata. (checked 14/10/2026)

### [Stripe vs Merchant of Record Fees: Paddle, Lemon Squeezy](https://kristools.com/calculator/stripe-vs-merchant-of-record)

**Formulas used**

- **Stripe direct** = domestic sales × 1.5% + €0.25 per domestic order + international sales × (3.15% + 2% currency conversion) + €0.25 per international order + 0.5% Stripe Tax on all revenue + your monthly VAT software and accountant cost.
- **Merchant of Record** (Lemon Squeezy or Paddle) = revenue × 5% + 0.50 per order, nothing else.The order count is monthly revenue divided by the average order value, rounded.

**Sources and dates:** [Stripe France pricing page](https://stripe.com/fr/pricing) (standard EEA cards 1.5% + €0.25, international cards 3.15% + €0.25, currency conversion +2%, Stripe Tax 0.5% per transaction for no-code integrations); [Paddle](https://www.paddle.com/pricing)'s public pricing (5% + 50¢) and [Lemon Squeezy](https://www.lemonsqueezy.com/pricing)'s pricing (5% + 50¢, surcharges listed in its help centre). Lemon Squeezy has been owned by Stripe since 2024, and Stripe now sells its own merchant-of-record product, Managed Payments. (checked 14/10/2026)

### [French PER Retirement Plan Calculator: Tax Savings](https://kristools.com/calculator/french-per-retirement-plan-calculator)

**What the tool calculates**

- **Upfront saving** = contributions × current marginal rate.
- **Capital at retirement** = initial deposit and monthly payments compounded monthly at the annual return net of fees ÷ 12.
- **Tax on a lump-sum exit** = contributions × retirement marginal rate + gains × 31.4% (12.8% income tax + 18.6% social levies).
- **Net tax gain** = total upfront saving − tax on the contribution part.

**Sources and dates:** [service-public.gouv.fr guide on the PER](https://www.service-public.gouv.fr/particuliers/vosdroits/F34982), checked on 12 October 2026: 2026 ceiling of 10% of 2025 earned income, capped at €37,680 with a €4,710 floor (based on the 2025 social security ceiling of €47,100), unused allowances carried forward 5 years, deduction limited to payments made before age 70 since 1 January 2026; gains taxed at 31.4% since 1 January 2026 after social levies rose to 18.6% under the 2026 social security financing act (checked on 14/10/2026).

### [US 401k Calculator: Retirement Growth and Employer Match](https://kristools.com/calculator/us-401k-calculator)

**The yearly calculation**

- **Your deferral** = salary × chosen rate, capped at $24,500 ($24,500 + $8,000 = $32,500 in the year you turn 50 and after).
- **Employer match** = salary × min(your rate, match cap) × match rate. With a 50% match up to 6% of pay, deferring 8% earns no more match than deferring 6%.
- **Growth** = (opening balance + half of the year's contributions) × return, as if contributions were spread over the year.
- Salary then rises by the annual raise.

**Sources and dates:** 2026 contribution limits ($24,500, $8,000 catch-up at 50+, $11,250 at ages 60-63) from IRS [news release IR-2025-111](https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500) of 13/11/2025 and Notice 2025-67, effective 01/01/2026 (checked on 14/10/2026).

### [FIRE Calculator: Financial Independence and the 4% Rule](https://kristools.com/calculator/fire-calculator)

**The formulas used**

- **FIRE number** = annual spending ÷ safe withdrawal rate (SWR). At 4% that is 25 years of spending; at 3.5%, about 28.6.
- **Savings rate** = (net income − spending) ÷ net income.
- **Real return** = nominal return − inflation (a simple Fisher approximation, floored at 0.1%).
- **Years to FIRE**: each year, portfolio = portfolio × (1 + real return) + annual savings, until it passes the target (70 years at most).
- **Variants**: Lean FIRE = 75% of spending, Fat FIRE = 140%, Barista FIRE = 50% (the other half is assumed to come from part-time work), all divided by the same SWR.
- **Coast FIRE**: the amount you need today to reach the target at 65 without saving more, i.e. target ÷ (1 + real return)65 − age.

**Sources and dates:** William P. Bengen, "[Determining Withdrawal Rates Using Historical Data](https://www.financialplanningassociation.org/sites/default/files/2021-04/MAR04%20Determining%20Withdrawal%20Rates%20Using%20Historical%20Data.pdf)", Journal of Financial Planning, October 1994 (30-year retirements tested on US data from 1926); Cooley, Hubbard and Walz, "[Retirement Savings: Choosing a Withdrawal Rate That Is Sustainable](https://www.aaii.com/journal/article/retirement-savings-choosing-a-withdrawal-rate-that-is-sustainable)", AAII Journal, February 1998 (the Trinity study). Annuity formula checked against Microsoft's examples for the [PMT](https://support.microsoft.com/en-us/office/pmt-function-0214da64-9a63-4996-bc20-214433fa6441) and [PV](https://support.microsoft.com/en-us/office/pv-function-23879d31-0e02-4321-be01-da16e8168cbd) functions. Default return and inflation are indicative, unverified values (checked 22/10/2026).

### [US Social Security Calculator: Benefits by Claiming Age](https://kristools.com/calculator/us-social-security-calculator)

**Sources and dates:** ages and percentages from the Social Security Administration ([Retirement Benefits Planner](https://www.ssa.gov/benefits/retirement/planner/agereduction.html), Retirement Benefits 2026 booklet); 2.8% COLA and $24,480 earnings-test limit for 2026 ([SSA 2026 COLA fact sheet](https://www.ssa.gov/news/en/cola/factsheets/2026.html), [release of 24/10/2025](https://www.ssa.gov/news/en/press/releases/2025-10-24.html)) (checked on 14/10/2026).

### [Discount and Sales Tax Calculator with Stacked Coupons](https://kristools.com/calculator/discount-and-sales-tax-calculator)

**Formula**

- Price after the first discount: P1 = price × (1 − r1).
- Subtotal after the coupon: P2 = P1 × (1 − r2).
- Effective discount: 1 − (1 − r1) × (1 − r2).
- Tax: P2 × rate; total = P2 + tax.

**Sources and dates:** [Texas Comptroller, Sales and Use Tax](https://comptroller.texas.gov/taxes/sales/): 6.25% state rate, up to 2% local tax, 8.25% maximum combined rate (checked 14/10/2026).

### [RMD Calculator: Required Minimum Distribution for IRA, 401k](https://kristools.com/calculator/rmd-calculator)

**The rule applied**

- **Starting age**: 73 if born between 1951 and 1959, 75 from 1960 (72 used before 1951).
- **Year's RMD** = balance at the previous 31 December ÷ Table III factor for the age reached by 31 December of the year (26.5 at 73, 24.6 at 75, 20.2 at 80, 2.0 from 120).
- **Estimated tax** = RMD × marginal rate entered.
- **10-year projection**: each year the RMD is withdrawn, then the return is applied to the remaining balance.

**Sources and dates:** Table III of [IRS Publication 590-B](https://www.irs.gov/publications/p590b) (2025 edition); starting ages of 73 and 75 set by section 107 of the SECURE 2.0 Act and the July 2024 final regulations (§1.401(a)(9)-2); 25% excise tax, reduced to 10% if corrected promptly, per the [IRS RMD FAQ](https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs) reviewed on 29/01/2026 (checked on 14/10/2026).

### [HSA Calculator: Triple Tax Advantage and Investment Growth](https://kristools.com/calculator/hsa-calculator)

**The calculation**

- Annual tax saving = capped contribution × (federal rate + state rate + 7.65% FICA).
- HSA, each year: (balance + capped contribution + employer contribution − any medical withdrawals) × (1 + return).
- Brokerage account: same starting balance, contribution after tax and FICA, employer contribution, and a return cut by 40% of your combined tax rates, i.e. 7.5% × (1 − 0.29 × 0.4) = 6.63%.

**Sources and dates:** [IRS, Rev. Proc. 2025-19](https://www.irs.gov/pub/irs-drop/rp-25-19.pdf): HSA limits of $4,400 and $8,750 for calendar year 2026; [IRS, Publication 969](https://www.irs.gov/publications/p969): employer contributions count toward the limit, $1,000 catch-up from 55, 20% additional tax lifted at 65 (checked 14/10/2026).

### [Crypto Tax Lot Optimizer (US): HIFO vs FIFO vs LIFO Gains](https://kristools.com/calculator/crypto-tax-lot-optimizer)

**Sources and dates:** IRS [Topic 409](https://www.irs.gov/taxtopics/tc409) (long-term gain after more than one year of holding, page updated 09/24/2026); IRS [Notice 2026-20](https://www.irs.gov/pub/irs-drop/n-26-20.pdf) (identifying units sold in your own books and records through 12/31/2026, FIFO order otherwise) (checked 10/14/2026)

### [Corporate Tax, Dividend vs Salary Remuneration Optimizer](https://kristools.com/calculator/dividend-vs-salary)

**How it is calculated**
The starting point is the profit available before paying the manager. In the all-salary and mixed scenarios, salary costs the company gross × 1.42 in an SASU (president treated as an employee) and gross × 1.35 in an SARL or EURL (majority manager, self-employed status); net pay before tax is 78% of gross in an SASU and 75% in an SARL. Your marginal income tax rate (TMI) applies to the whole net salary. The remaining profit pays corporate tax, then dividends bear either the 31.4% PFU or the progressive scale: TMI on 60% of the amount (40% allowance) plus 18.6% social levies on 100%.

**Sources and dates:** French corporate tax under [article 219 of the Code général des impôts](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046868562): 15% reduced rate up to €42,500 of profit for financial years ending on or after 31 December 2022 (Finance Act for 2023, article 37), limited to companies with turnover up to €10 million and at least 75% held by individuals; standard rate 25%; both unchanged for 2026. Dividends: 31.4% PFU (12.8% income tax + 18.6% social levies) on income received from 1 January 2026, following the CSG increase in the 2026 Social Security Financing Act ([law no. 2025-1403 of 30 December 2025, article 12](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000053226452)); 30% before that. Majority managers' dividends: [article L131-6 of the Code de la sécurité sociale](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048683707). (checked 14/10/2026)

### [Couple Bill Split Calculator: 50/50 or by Income Share](https://kristools.com/calculator/couple-bill-split-calculator)

**The three methods**

- **50/50**: each partner pays half of the expenses.
- **Proportional**: partner 1's share = income 1 ÷ (income 1 + income 2), applied to total expenses.
- **Equal leftover**: partner 1's share = (expenses + income 1 − income 2) ÷ 2.

**Sources and dates:** French Civil Code, articles [214](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006422754) and [515-4](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000028748096), versions in force on 14/10/2026; [Spanish Civil Code, article 1438](https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763#art1438), wording of Law 11/1981 in force since 8 June 1981; [German BGB, § 1360](https://www.gesetze-im-internet.de/bgb/__1360.html), current version (checked on 14/10/2026).

### [Crypto Fear and Greed Index today: Bitcoin sentiment score](https://kristools.com/calculator/crypto-fear-and-greed-index)

**Alternative.me's method**

- **Volatility** and maximum drawdowns against their 30-day and 90-day averages: an unusual rise reads as fear.
- **Momentum and volume**: heavy buying volume in a rising market reads as greed.
- **Dominance**: a growing Bitcoin share of total crypto market cap reads as caution.

**Sources and dates:** [Alternative.me, Crypto Fear & Greed Index (method and API usage rules)](https://alternative.me/crypto/fear-and-greed-index/) (checked 15/10/2026)

### [Bitcoin transaction fee calculator: live sat/vB and cost](https://kristools.com/calculator/bitcoin-transaction-fee-calculator)

**Sources and dates:** [mempool.space, REST API documentation (recommended fees and prices)](https://mempool.space/docs/api/rest) (checked 15/10/2026)

### [Argentina Inflation Calculator: Adjust Pesos by INDEC CPI](https://kristools.com/calculator/argentina-inflation-calculator)

**The formula**
Adjusted amount = amount × CPI(target month) ÷ CPI(starting month). Cumulative inflation is the ratio of the two indices minus 1; the monthly average is the constant rate giving the same total, (ratio)^(1/n) − 1 over n months; the loss of purchasing power is 1 − 1/ratio.

**Sources and dates:** [datos.gob.ar, IPC Nivel General Nacional series (INDEC)](https://datos.gob.ar/series/api/series/?ids=148.3_INIVELNAL_DICI_M_26); [INDEC, consumer price index](https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-5-31); INDEC release "IPC agosto 2026" of 10/09/2026 (checked on 15/10/2026).

### [Brazil CDI x poupança calculator: which pays more?](https://kristools.com/calculator/brazil-cdi-x-poupanca-calculator)

**Formulas used**

- **CDI investment**: gross gain = amount × ((1 + CDI)^(1/252) − 1) × % of CDI, compounded over estimated business days (calendar days × 252 ÷ 365).
- **IOF**: 96% of the return on day 1, falling to 0 on day 30.
- **Income tax**: 22.5% up to 180 days, 20% from 181 to 360, 17.5% from 361 to 720, 15% beyond. LCI and LCA are exempt.
- **Poupança**: monthly return published by the Banco Central, credited on each full monthly anniversary, tax-free.

**Sources and dates:** [Banco Central do Brasil, SGS](https://www3.bcb.gov.br/sgspub/); regressive income tax from Lei 11.033/2004, art. 1, as listed by the [Receita Federal (2026 tables)](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026), LCI/LCA exemption in art. 3 of [Lei 11.033/2004](https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11033.htm); IOF from [Decreto 6.306/2007, art. 32 and annex](https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/d6306.htm); poupança rule from [Lei 12.703/2012](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12703.htm) (checked on 15/10/2026).

### [Colombia UVT to pesos converter: UVT 2026 (COP 52,374)](https://kristools.com/calculator/colombia-uvt-to-pesos-converter)

**Formula**
Pesos = number of UVT × UVT value for the year. The other way, UVT = pesos ÷ UVT value, with no statutory rounding. The value is updated each year with the DANE middle-income consumer price index measured October to October (+5.17% for 2026).

**Sources and dates:** [DIAN resolution 000238 of 15 Dec 2025 (2026 UVT)](https://normograma.dian.gov.co/dian/compilacion/docs/resolucion_dian_0238_2025.htm), [resolution 000193 of 2024 (2025 UVT)](https://normograma.dian.gov.co/dian/compilacion/docs/resolucion_dian_0193_2024.htm), [Estatuto Tributario, art. 868 (rounding)](https://www.cancilleria.gov.co/sites/default/files/Normograma/docs/estatuto_tributario_pr035.htm), [Ley 2277 of 2022 (arts. 206-10 and 336)](https://normograma.dian.gov.co/dian/compilacion/docs/ley_2277_2022.htm); the 2020 to 2024 values come from DIAN resolutions 000084/2019, 000111/2020, 000140/2021, 001264/2022 and 000187/2023 (checked 15 Oct 2026).

### [Livret A Interest Calculator (France): Fortnight Rule](https://kristools.com/calculator/livret-a-interest-calculator-france)

**Formula**
Yearly interest = sum, over the 24 fortnights, of the earning balance × annual rate ÷ 24. A fortnight's earning balance counts deposits made before it starts and deducts withdrawals made during or before it. The rate is reviewed on 1 February and 1 August, so the tool uses one rate for January, one for February to July and one for August to December.

**Sources and dates:** [Service-public.fr, Livret A](https://www.service-public.gouv.fr/particuliers/vosdroits/F2365) (fortnight rule, €22,950 cap, 1.7% since 01/08/2026); [Service-public.fr, LDDS](https://www.service-public.gouv.fr/particuliers/vosdroits/F2368) (€12,000 cap); [Service-public.fr, LEP](https://www.service-public.gouv.fr/particuliers/vosdroits/F2367) (€10,000 cap, 2.5% since 01/02/2026); [French government, rate rise on 1 August 2026](https://www.info.gouv.fr/actualite/augmentation-du-taux-du-livret-a-a-compter-du-1er-aout-2026) (order of 28/07/2026: Livret A and LDDS from 1.5% to 1.7%, LEP kept at 2.5%); 1.7% and 2.7% from 01/08/2025 to 31/01/2026 (checked on 15/10/2026).

### [UMA to pesos calculator: Mexico UMA 2026 (117.31 MXN)](https://kristools.com/calculator/uma-to-pesos-mexico)

**Formula**

- Pesos = number of UMA × UMA value (daily, monthly or annual).
- UMA = pesos ÷ UMA value.
- Monthly value = daily value × 30.4; annual value = monthly value × 12 (art. 4 of the Ley para Determinar el Valor de la UMA).Each year INEGI multiplies the previous daily value by 1 + the December year-on-year INPC inflation rate: +3.69% for 2026. The value is published in the DOF in the first 10 days of January and applies from 1 February to the following 31 January, so January 2026 still used the 2025 value (113.14 pesos).

**Sources (checked 23 October 2026):** [INEGI, UMA page](https://www.inegi.org.mx/temas/uma/); [INEGI press release 1/26 of 8 January 2026](https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2026/uma/uma2026.pdf); [DOF of 9 January 2026 (2026 values and method)](https://dof.gob.mx/nota_detalle.php?codigo=5778072&fecha=09/01/2026); DOF of 28 January 2016 (initial value). 2017 to 2025 values: DOF of 10 January 2017 and INEGI press releases from January 2018 to 2025.

### [50 30 20 budget planner: envelopes and money left](https://kristools.com/calculator/50-30-20-budget-planner)

**Method**
The rule splits monthly take-home pay into three groups: 50% for needs (costs you cannot avoid), 30% for wants and 20% for savings. The tool works out each group's target (income × percentage), adds up the envelopes you put in it and shows the amount left to budget: income minus all envelopes.

- The three percentages are editable. When they do not add up to 100%, a banner shows the unassigned share or the excess.
- A negative remainder means your envelopes exceed your income.
- One currency per budget: it only changes the display, nothing is converted.

**Sources and dates:** [Simon & Schuster, All Your Worth (Elizabeth Warren and Amelia Warren Tyagi, Free Press, March 8, 2005)](https://www.simonandschuster.co.uk/books/All-Your-Worth/Elizabeth-Warren/9780743279741): split into must-haves, wants and savings (checked October 29, 2026). 50/30/20 is the name the rule goes by; the percentages can be changed in the tool.

### [Dividend calculator: yield, income and DRIP growth](https://kristools.com/calculator/dividend-calculator)

**Formulas**

- Yield = annual dividend per share ÷ share price.
- Annual gross income = shares × dividend per share; monthly = annual ÷ 12, an average, since payments may be quarterly.
- Net = gross × (1 − withholding) × (1 − tax), with your rates.
- Reinvestment: at each payment the net dividend buys shares at that day's price (fractions allowed, no fees); dividend and price grow each year at the rates you enter.

**Sources and dates:** [SEC, Investor.gov, Direct Investment Plans](https://www.investor.gov/introduction-investing/investing-basics/glossary/direct-investment-plans-buying-stock-directly): what a dividend reinvestment plan is and possible fees (checked October 29, 2026).

### [Inheritance tax in France: allowances and rates](https://kristools.com/calculator/inheritance-tax-in-france)

**Method**

- The heir's net share, after debts and costs.
- Allowance (CGI art. 779 and 788 IV), plus €159,325 for a disabled heir. A grandchild representing a predeceased parent shares that parent's €100,000 allowance; a nephew representing a predeceased brother or sister shares €15,932 and gets the sibling rates.
- Gifts received from the deceased in the last 15 years are added back (art. 784), except declared family gifts of money: they use up the allowance first, then the lowest brackets.
- Rates: 5% to 45% in the direct line, 35% then 45% above €24,430 between siblings, 55% up to the 4th degree, 60% beyond and between non-relatives.

**Sources and dates:** [CGI art. 777](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000030061736), [art. 779](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000026292566), [art. 784](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033809289), [art. 788](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042194220) (Legifrance, versions in force), [service-public.fr F14198](https://www.service-public.gouv.fr/particuliers/vosdroits/F14198) for art. 796-0 bis and 796-0 ter (checked on 28 November 2026)

## Business and freelance (37 tools)

### [French Freelance Status Simulator: SASU, EURL, Micro](https://kristools.com/calculator/french-freelance-status-simulator)

**Rules applied**

- **Micro (BNC)**: contributions of 25.6% of turnover (19.2% with ACRE), income tax on 66% of turnover; ranked last above €83,600.
- **Expenses**: subtracted from the super net for every status. In micro they reduce neither contributions nor tax; with an umbrella company they are refunded free of contributions up to 30% of turnover.
- **EURL**: turnover − expenses − perks, divided by 1.45 (1.25 with ACRE) to get net pay.
- **SASU**: salary cost = 1.8 × net; corporate tax 15% up to €42,500 then 25%; dividends at the 31.4% flat tax. Default mixed strategy: 60% salary, 40% profit.
- **Umbrella company**: management fee (7%), then net = base ÷ 1.9.
- Income tax on the 2026 brackets with family quotient, after a 10% deduction on salaries.

**Sources and dates:** [French Finance Act for 2026](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000053508155) (brackets on 2025 income); [Entreprendre Service Public](https://entreprendre.service-public.gouv.fr/vosdroits/F36232): micro-BNC 25.6% from 01/01/2026, €83,600 micro ceiling for 2026 to 2028, 31.4% flat tax (Social Security Financing Act 2026) from 01/01/2026, 15% corporate tax up to €42,500; [Decree 2026-69](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053449085) (ACRE at 25% from 01/07/2026); €37,500 VAT franchise threshold; 2026 PASS of €48,060 ([order of 22/12/2025](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053143451)) (checked 14/10/2026).

### [French Invoice Generator: Invoices, Quotes, Credit Notes](https://kristools.com/calculator/french-invoice-generator)

**The calculation**
Net total = Σ (quantity × unit price excl. VAT). VAT at a given rate = Σ of lines at that rate × rate. Gross total = net total + Σ VAT. Amounts are shown to two decimals.

**Sources and dates:** [Entreprendre Service Public, mandatory invoice mentions](https://entreprendre.service-public.gouv.fr/vosdroits/F31808) (French Commercial Code art. L441-9, General Tax Code annex II art. 242 nonies A and art. 293 B, Finance Act for 2024 art. 91), checked 11/08/2026; [Commercial Code art. L441-10](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038414392) (penalties of at least three times the legal interest rate) and [D441-5](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043197457) (€40 fee) (checked 14/10/2026).

### [Freelance Rate Calculator: Hourly vs Value-Based Pricing](https://kristools.com/calculator/hourly-vs-value-based-pricing)

**Formulas**

- Required revenue = desired net income ÷ (1 − charges %) + annual business expenses.
- Billable days = (52 − weeks off) × billable days per week.
- Minimum day rate = required revenue ÷ billable days, rounded up; hourly rate = required revenue ÷ (days × 7 h).
- Value price = value created for the client × share captured, spread over a fixed 10-day project to give an effective day rate.

**Sources and dates:** 25.6% overall rate for BNC micro-entrepreneurs under the French general scheme since 1 January 2026 ([Entreprendre Service Public news item of 27 February 2026](https://entreprendre.service-public.gouv.fr/actualites/A18823)), plus a 0.2% training levy ([French Labour Code, article L6331-48](https://code.travail.gouv.fr/code-du-travail/l6331-48)) (checked on 14/10/2026).

### [E-Commerce Margin Calculator: Pricing, Break-Even and ROAS](https://kristools.com/calculator/e-commerce-margin-calculator)

**The formulas**
Pre-tax price = price incl. VAT ÷ (1 + VAT rate). Payment fees = (price incl. VAT + shipping charged to the customer) × rate + fixed fee. Net shipping = shipping and packaging − shipping charged to the customer, never below zero. Returns allowance = (purchase cost + shipping and packaging) × return rate. Variable cost per sale = purchase cost + net shipping + payment fees + returns allowance + customer acquisition cost (CAC). Net profit per sale = pre-tax price − variable cost. Break-even = monthly fixed costs ÷ net profit per sale, rounded up. Minimum ROAS = pre-tax price ÷ (pre-tax price − variable cost excluding CAC): below it, advertising costs more than it brings in.

**Sources and dates:** [Stripe France pricing page](https://stripe.com/fr/pricing) as displayed on 14/10/2026: 1.5% + 0.25 for standard EEA cards, 2.8% + 0.25 for premium cards, 3.15% + 0.25 for international cards; French standard VAT rate of 20% ([Article 278 of the General Tax Code](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000026950057), in force since 01/01/2014) (checked on 14/10/2026).

### [GDPR Data Retention Periods in France (CNIL Guide)](https://kristools.com/calculator/data-retention-periods-in-france)

**Periods shown by the tool (French rules)**
DataPeriodStarting point and ruleProspects3 yearslast contact initiated by the prospect; opening an email does not count (CNIL framework)Invoices, accounts10 yearsfinancial year-end (French Commercial Code, Art. L123-22)Staff, payroll5 to 50 yearscopy of payslips: 5 years (Labour Code, Art. L3243-4); electronic payslip available for 50 years or until a statutory age plus 6 years (Art. D3243-8)Cookies, logs6 to 13 monthsaudience cookie: 13 months; visitor's choice: 6 months; access logs: 6 months to 1 year (CNIL)Rejected CVs2 yearslast contact, talent pool only with the candidate's agreement (CNIL)

**Sources and dates:** [CNIL, Q&A on the commercial management framework](https://www.cnil.fr/fr/questions-reponses-sur-les-referentiels-relatifs-la-gestion-des-activites-commerciales-et-des) (28/01/2022); [French Commercial Code, Art. L123-22](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006219327/); French Labour Code, Art. L3243-4 and [Art. D3243-8](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033627046) (in force since 01/01/2017); [CNIL cookie FAQ](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ) (guidelines of 17/09/2020); [CNIL, keeping a candidate's file](https://www.cnil.fr/fr/cnil-direct/question/recrutement-un-employeur-peut-il-conserver-mon-dossier); CNIL logging recommendation (deliberation 2021-122 of 14/10/2021) (checked 14/10/2026).

### [US Sales Tax Calculator: State and County Rates](https://kristools.com/calculator/us-sales-tax-calculator)

**How the tool calculates**

- Applied rate = state rate + the state's average local rate (or the one you enter), if the local tax box is ticked.
- Pre-tax to total: tax = amount × rate; reverse: pre-tax = amount ÷ (1 + rate).
- Exemptions: prescription drugs everywhere; groceries and clothing according to a per-state flag, which then sets the whole rate to 0. In Kansas and Illinois, groceries pay 0% state tax plus local tax: the state average in Kansas, at most 1% in Illinois (municipalities that adopted it). $100 of groceries in Kansas therefore costs $102.16.

**Sources and dates:** [CDTFA](https://cdtfa.ca.gov/taxes-and-fees/know-your-rate.htm), California base rate of 7.25%; [Louisiana Department of Revenue](https://revenue.louisiana.gov/tax-education-and-faqs/faqs/sales-tax-reform/what-is-the-state-sales-tax-rate/), 5% from 01/01/2025; [DC Office of Tax and Revenue](https://otr.cfo.dc.gov/page/sales-and-use-tax-faqs), 6% until 30/09/2027 (increase postponed); [Kansas Department of Revenue](https://www.ksrevenue.gov/taxnotices/notice24-21.pdf), Notice 24-21; [Illinois Department of Revenue](https://tax.illinois.gov/research/publications/bulletins/fy-2026-03.html), bulletin FY 2026-03 (checked 14/10/2026).

### [Stripe & PayPal Fee Calculator with 1099-K Threshold](https://kristools.com/calculator/stripe-and-paypal-fee-calculator)

**Formulas**

- Fee = amount charged × rate + fixed fee; net = amount − fee.
- Amount to charge for a target net = (net + fixed fee) ÷ (1 − rate).

**Sources and dates:** Stripe US 2.9% + 30¢ and Shopify Basic US 2.9% + 30¢ (taken from the official sites via search; the US pricing pages do not display from France); [PayPal US merchant fees](https://www.paypal.com/us/business/paypal-business-fees) updated 1 October 2026 (PayPal Checkout 3.49% + $0.49, standard card payments 2.99% + $0.49, goods and services between accounts 2.99%); [Square help centre](https://squareup.com/help/us/en/article/5068-what-are-square-s-fees), Free plan (in person 2.6% + 15¢ since 25 February 2025, online store and invoices 3.3% + 30¢, online API 2.9% + 30¢); IRS news release [IR-2025-107](https://www.irs.gov/newsroom/irs-issues-faqs-on-form-1099-k-threshold-under-the-one-big-beautiful-bill-dollar-limit-reverts-to-20000) of 23 October 2025 and [Form 1099-K general FAQ](https://www.irs.gov/newsroom/form-1099-k-faqs-general-information) updated 3 April 2026 (no threshold for payment card transactions) (checked 14/10/2026).

### [EU VAT Calculator: OSS Rates and Reverse Charge](https://kristools.com/calculator/eu-vat-calculator)

**Rule applied**

- **Sale within one country**: the seller's national rate.
- **Business customer in another state**: 0% VAT on the invoice, the customer reverse-charges the tax in their country (Article 138 of Directive 2006/112/EC exemption for goods, Article 196 reverse charge for services).
- **Consumer in another state, OSS ticked**: the buyer country's rate, declared through the One-Stop Shop.
- **Consumer, box unticked**: the seller country's rate, as long as your EU distance sales stay below €10,000 excluding VAT per year.The calculation works both ways: gross = net × (1 + rate) and net = gross ÷ (1 + rate). In a country with no super-reduced rate, the tool uses the reduced rate.

**Sources and dates:** [Directive 2006/112/EC](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=celex%3A32006L0112), Art. 59c (single €10,000 threshold applicable since 1 July 2021), Arts. 138 and 196; national rates updated, including Estonia 24% since 1 July 2025, Slovakia 23% and 19% since 1 January 2025, Romania 21% and 11% since 1 August 2025, Finland 13.5% and Lithuania 12% since 1 January 2026 (checked 14/10/2026).

### [GDPR Fine Calculator: Article 83 Risk Assessment](https://kristools.com/calculator/gdpr-fine-calculator)

**Sources and dates:** GDPR Art. 83(2), (4) and (5), applicable since 25/05/2018 ([CNIL, GDPR Chapter VIII](https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre8)); Art. 33(1), 72-hour notification ([CNIL, GDPR Chapter IV](https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre4)); EDPB Guidelines 04/2022, final version of 24/05/2023 ([EDPB, calculation of fines](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-042022-calculation-administrative-fines-under_en)) (checked 14/10/2026).

### [EU E-Invoicing Cost Simulator: Peppol and Factur-X](https://kristools.com/calculator/eu-e-invoicing-cost-simulator)

**The calculation**
Annual invoices = (invoices sent + invoices received per month) × 12. Annual savings = annual invoices × (paper or PDF unit cost − e-invoice unit cost). Time saved = annual invoices × 13 minutes ÷ 60. The payment delay (DSO) reduction shown is a fixed 9 days that does not depend on any input.

**Sources and dates:** [entreprendre.service-public.fr news item](https://entreprendre.service-public.gouv.fr/actualites/A18953) stating that e-invoicing has applied since 1 September 2026 (2 September 2026); [impots.gouv.fr e-invoicing page](https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique) (updated 01/09/2026); [German Federal Ministry of Finance FAQ on the E-Rechnung](https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html): receipt mandatory since 01/01/2025, issuance after transition periods ending in late 2026 and late 2027 (checked on 14/10/2026).

### [EU CBAM Calculator: Carbon Border Adjustment Mechanism](https://kristools.com/calculator/eu-cbam-calculator)

**The tool's formula**
Cost = tonnes imported × intensity (t CO₂e/t) × share covered (%) × (EU ETS price − carbon price paid at origin). The net price never goes below zero. The "100% projection" repeats the calculation with a 100% share, the situation planned for 2034. Default intensities: blast-furnace steel 2.1, electric-arc steel 0.45, unwrought aluminium 6.8, processed aluminium 3.2, clinker 0.85, ammonia 2.4, grey hydrogen 9.5, green hydrogen 0.1 (the tool's reference figures, to be replaced by the actual emissions declared by the producer).

**Sources and dates:** Regulation (EU) 2023/956 as amended by Regulation (EU) 2025/2083 of 8 October 2025; European Commission, [price of CBAM certificates](https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism/price-cbam-certificates_en) (Q3 published 05/10/2026), [CBAM definitive regime](https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism/cbam-definitive-regime_en) and [CBAM questions and answers](https://taxation-customs.ec.europa.eu/document/download/013fa763-5dce-4726-a204-69fec04d5ce2_en) (updated 27/05/2026) (checked 14/10/2026)

### [US Section 179 Calculator with Bonus Depreciation](https://kristools.com/calculator/us-section-179-calculator)

**How the tool calculates**

- Eligible cost = price × business-use share.
- Section 179 (only above 50% business use; otherwise the tool shows "Ineligible") = eligible cost, capped at $32,000 for an SUV over 6,000 lb and $20,300 for a passenger car, and at the $2,560,000 limit reduced by purchases above $4,090,000.
- Bonus depreciation = remainder × chosen rate (not for passenger cars, nor for vehicles used 50% or less for business; machinery keeps it on its business share).
- Year-1 MACRS = balance × 20% (5-year property, half-year convention), or 10% straight-line (ADS) for a vehicle used 50% or less for business. For a passenger car, the whole first-year amount stays capped at $20,300: a $50,000 car gives $20,300.
- Saving = total deducted × (federal bracket + state rate); net cost = price − saving.

**Sources and dates:** [P.L. 119-21 of 04/07/2025](https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm), sections 70301 (100% bonus for property acquired after 19/01/2025) and 70306; [IRS Rev. Proc. 2025-32](https://www.irs.gov/pub/irs-drop/rp-25-32.pdf) ($2,560,000, $4,090,000 and $32,000 for tax years beginning in 2026); [Rev. Proc. 2026-15](https://www.irs.gov/irb/2026-13_IRB) of 23/03/2026 ($20,300); [Publication 946](https://www.irs.gov/publications/p946) (checked 14/10/2026). An estimate, not a substitute for a tax adviser.

### [EU CSRD Compliance Checker: Thresholds and ESRS](https://kristools.com/calculator/eu-csrd-compliance-checker)

**Sources and dates:** [Directive (EU) 2022/2464](https://eur-lex.europa.eu/eli/dir/2022/2464/oj/eng) (CSRD); [Delegated Directive (EU) 2023/2775](https://eur-lex.europa.eu/eli/dir_del/2023/2775/oj/eng) (€25m and €50m thresholds); [Directive (EU) 2025/794](https://eur-lex.europa.eu/eli/dir/2025/794/oj/eng), published in the OJ on 16 April 2025, in force since 17 April 2025; [Directive (EU) 2026/470](https://eur-lex.europa.eu/eli/dir/2026/470/oj/eng), published in the OJ on 26 February 2026, in force since 18 March 2026, to be transposed by 19 March 2027 (checked 14/10/2026).

### [US R&D Tax Credit & Payroll Offset Calculator (Form 6765)](https://kristools.com/calculator/us-r-and-d-tax-credit)

**How the tool calculates**

- QREs = W-2 engineer wages + R&D supervisor wages + 65% of US contractor costs + cloud and supplies.
- ASC credit = 14% × (QREs − 50% × average QREs of the 3 prior years); 6% × QREs if any one of the three prior years has no QREs.
- Net credit with the 280C election = gross credit × 79%.
- Payroll offset = min(gross credit; $500,000), if the startup box is ticked, gross receipts

**Sources and dates:** [Instructions for Form 6765](https://www.irs.gov/instructions/i6765) (revision 12/2025: 65%, 79%, section 174A); [IRS, qualified small business payroll tax credit](https://www.irs.gov/businesses/small-businesses-self-employed/qualified-small-business-payroll-tax-credit-for-increasing-research-activities) ($500,000 since the Inflation Reduction Act, tax years beginning after 31/12/2022); [P.L. 119-21 of 04/07/2025](https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm), section 70302; Internal Revenue Code, section 41 (checked 14/10/2026). An estimate, not a substitute for a tax adviser.

### [US QSBS Calculator: Section 1202 Capital Gain Exemption](https://kristools.com/calculator/us-qsbs-calculator)

**How the tool calculates**

- Gain = sale proceeds − acquisition cost.
- Eligibility: C-Corporation, gross assets ≤ $50M at issuance, qualified business, held for at least 5 years.
- Exclusion = min(gain; max($10M; 10 × cost)) × rate: 100% after 27/09/2010, 75% between 18/02/2009 and 27/09/2010, 50% before.
- Federal tax = gain above the cap × 23.8% (20% + 3.8% NIIT); with a 50% or 75% exclusion, the non-excluded part below the cap is taxed at 31.8% (28% rate + 3.8% NIIT). Example: 2009-2010 shares bought for $100,000 and sold for $1,100,000 leave $250,000 non-excluded, i.e. $79,500 of federal tax.
- State tax: California (13.3%) and New York (10.9%) tax the whole gain; elsewhere, only the non-excluded part.

**Sources and dates:** Internal Revenue Code, section 1202; [P.L. 119-21 of 04/07/2025](https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm), section 70431; [Washington Department of Revenue](https://dor.wa.gov/forms-publications/publications-subject/special-notices/new-tiered-rates-washingtons-capital-gains-tax), 7% and 9.9% rates on 2025 capital gains (checked 14/10/2026). An estimate, not a substitute for a tax adviser.

### [EU DSA Compliance Checker: Cookie Consent and Fine Risk](https://kristools.com/calculator/eu-dsa-compliance-checker)

**What the tool calculates**

- **DSA fine ceiling** = 6% of the annual worldwide turnover entered.
- **Maximum daily penalty payment** = turnover ÷ 365 × 5%.
- **GDPR ceiling applied to cookies** = the higher of €20M and 4% of turnover.
- **VLOP status**: reached at 45 million monthly active users in the EU. The service type does not change it.
- **Compliance index**, the tool's own heuristic: 100 minus risk points, kept between 5 and 100. It adds 0.8 point per point of banner score below 70%, 35 for dark patterns, 25 without a notice-and-action mechanism, 30 for a marketplace without seller checks (Art. 30) and 15 for a VLOP. Below 50 the risk is critical, 50 to 74 moderate, 75 and above low.

**Sources and dates:** Regulation (EU) 2022/2065, Art. 25, 33 (45 million threshold), 52 and 74 (6%), 76 (5% penalty payments), applicable to all platforms since 17/02/2024 ([European Commission, DSA enforcement](https://digital-strategy.ec.europa.eu/en/policies/dsa-enforcement)); GDPR Art. 83(5), applicable since 25/05/2018 ([CNIL, text of GDPR Chapter VIII](https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre8)); CNIL cookie guidelines (deliberation 2020-091 of 17/09/2020) and recommendation ([CNIL cookie Q&A](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ)) (checked 14/10/2026).

### [EU Cross-Border Social Security & A1 Certificate Simulator](https://kristools.com/calculator/eu-cross-border-social-security)

**The two rules applied**
Regulation (EC) No 883/2004 (Art. 13) attaches an employee working in several states to a single scheme. If at least 25% of their working time or pay falls in their country of residence (the substantial-activity threshold, Art. 14(8) of Regulation 987/2009), that country's social security applies. The tool turns your telework days into a share of a five-day week: 1.5 days is 30%, 2 days is 40%.

With the framework-agreement box ticked, the employer's scheme is kept as long as telework in the country of residence stays below 50%; at 2.5 days (50%) the tool switches to the residence scheme.

**Sources and dates:** [Regulation (EC) No 883/2004](https://eur-lex.europa.eu/eli/reg/2004/883/oj/eng), Arts. 13 and 16; [Regulation (EC) No 987/2009](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=celex:32009R0987), Art. 14(8) (25% threshold); multilateral framework agreement on cross-border telework, applicable since 1 July 2023, [signatory list kept by the Belgian FPS Social Security](https://socialsecurity.belgium.be/en/internationally-active/cross-border-telework-eu-eea-and-switzerland) as depositary (checked 14/10/2026).

### [EU AI Act Compliance Checker: Risk Class and Fines](https://kristools.com/calculator/eu-ai-act-compliance-checker)

**Sources and dates:** [Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng) on artificial intelligence, Arts. 5, 51, 99, 101 and 113; amending [Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng), published in the OJ on 24 July 2026, in force since 27 July 2026 (checked 14/10/2026).

### [EU Whistleblowing Directive 2019/1937 Compliance Auditor](https://kristools.com/calculator/eu-whistleblowing-directive)

**Sources and dates:** [Directive (EU) 2019/1937](https://eur-lex.europa.eu/legal-content/en/TXT/?uri=CELEX%3A32019L1937), Arts. 8, 9 and 26; French [Law No. 2022-401 of 21 March 2022](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000045388745) (Waserman Law), in force on 1 September 2022; [Decree No. 2022-1284 of 3 October 2022](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000046357368), Art. 4; [Law No. 2016-1691, Art. 13](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000045391834/), version of 1 September 2022 (checked 14/10/2026).

### [Cold Email Deliverability Checker: Spam Words and Warmup](https://kristools.com/calculator/cold-email-deliverability-checker)

**How the score is calculated**
Score = 30 + 15 (SPF) + 15 (DKIM) + 15 (DMARC) + 10 (custom tracking domain) + 15 (continuous warmup), then −8 per risky phrase, −10 if a word has at least four capital letters in a row and −8 beyond two exclamation marks. The result is kept between 10 and 100: 80 and above, primary inbox likely; 60 to 79, risk of the Promotions tab; below 60, spam risk.

**Sources and dates:** [Google's sender guidelines for Gmail](https://support.google.com/a/answer/81126) and the [Yahoo Sender Hub](https://senders.yahooinc.com/best-practices/) best practices, enforced since February 2024. Every sender must set up SPF or DKIM and keep complaints below 0.3%; DMARC (p=none accepted), SPF and DKIM together and one-click unsubscribe are required for bulk senders, meaning more than 5,000 messages a day to Gmail (checked on 14/10/2026).

### [Late Payment Interest Calculator for Overdue Invoices](https://kristools.com/calculator/late-payment-interest-calculator)

**Formula**
Interest = invoice amount incl. VAT × annual rate ÷ 365 × days late. Total due = invoice + interest + €40 (box ticked by default).

**Sources and dates:** [French Commercial Code, Arts. L441-10](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038414392) and [D441-5](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043197457) (€40 fee, version of Decree No. 2021-211 of 24 February 2021); [ECB key rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html): 2.15% since 11 June 2025, 2.40% since 17 June 2026 (checked 14/10/2026).

### [GDPR Privacy Policy Generator and Website Legal Notice](https://kristools.com/calculator/gdpr-privacy-policy-generator)

**Sources and dates:** French [Act no. 2004-575 of 21 June 2004](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000801164) (LCEN), art. 1-1 and 19, and the list of mandatory website notices on [Entreprendre Service Public](https://entreprendre.service-public.gouv.fr/vosdroits/F37351) (checked 13/10/2026); GDPR, [Regulation (EU) 2016/679](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679); [CNIL guidance on managing commercial activities](https://www.cnil.fr/sites/cnil/files/atoms/files/referentiel_traitements-donnees-caractere-personnel_gestion-activites-commerciales.pdf) (3 years for prospects) (checked 14/10/2026).

### [Freelance Hourly Rate to Salary Calculator (1099 vs W-2)](https://kristools.com/calculator/hourly-rate-to-salary-calculator)

**Formula used**

- Annual revenue = hourly rate × billable hours per week (60 at most) × (52 − unpaid weeks).
- Net profit = revenue − tools and overhead × 12 (health insurance is not a business expense).
- Self-employment tax = 12.4% × the lower of (profit × 92.35%) and $184,500, plus 2.9% × profit × 92.35%.
- Income tax = (profit − health insurance × 12 − half of the SE tax) × the rate you enter.
- Take-home = profit − health insurance − SE tax − income tax. The W-2 equivalent shown is revenue × 0.72.

**Sources and dates:** 12.4% Social Security and 2.9% Medicare on 92.35% of net earnings, half of the tax deductible, Additional Medicare Tax above $200,000 for single filers (IRS [Tax Topic 554](https://www.irs.gov/taxtopics/tc554), reviewed 24/09/2026); Social Security wage base of $184,500 for 2026 earnings, up from $176,100 in 2025 ([SSA 2026 COLA fact sheet](https://www.ssa.gov/news/en/cola/factsheets/2026.html), effective 1 January 2026) (checked on 14/10/2026).

### [Invoice Number Generator: Sequential Invoice and Quote IDs](https://kristools.com/calculator/invoice-number-generator)

**Invoice number rules by country**
Each text below requires a number that identifies the invoice and follows a sequence. The EU directive, the United Kingdom and Germany allow one or more series; France and Spain accept separate series when the way the business operates justifies them.

CountryRequirementReferenceFranceUnique number based on a chronological, continuous sequence; separate series allowed when the business's operating conditions justify themFrench General Tax Code (CGI), annex II, art. 242 nonies AEuropean UnionSequential number, based on one or more series, which uniquely identifies the invoiceDirective 2006/112/EC, art. 226(2)United KingdomVAT invoices: sequential number based on one or more series which uniquely identifies the documentHMRC, VAT Notice 700, para. 16.3.1GermanySequential number with one or more series of numbers, assigned once by the issuer to identify the invoiceUStG, § 14(4) no. 4SpainNumber and, where applicable, series; numbering within each series is consecutive; separate series when there are reasons that justify them (several establishments, operations of different kinds)Royal Decree 1619/2012, art. 6.1(a)ItalySequential number that uniquely identifies the invoiceDPR 633/1972, art. 21(2)(b), text in force until 31/12/2026, repealed from 1 January 2027 by Legislative Decree no. 10 of 19 January 2026PortugalInvoices must be dated and numbered sequentiallyPortuguese VAT Code (CIVA), art. 36(5)United StatesIRS guidance allows any record-keeping system that clearly shows income and expenses and sets no invoice number format; invoices are among the supporting documents to keepIRS, “What kind of records should I keep”
- France also forbids gaps and duplicates within a series, and numbers deleted or inserted afterwards: a wrong invoice is corrected with a credit note that cites the original invoice. The continuity rule covers invoices and credit notes; quote numbering is free.
- A distinct prefix for each series (per site, per document type) keeps the series apart.This table summarises the texts as read on 11 November 2026 and is not legal advice: check the rules for your country and business with your tax authority or an accountant.

**Sources and dates:** [VAT Directive 2006/112/EC, art. 226](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006L0112-20250414) (consolidated version of 14 April 2025); [HMRC VAT Notice 700, para. 16.3.1](https://www.gov.uk/guidance/vat-guide-notice-700) (updated 25 June 2026); [German VAT Act (UStG), § 14](https://www.gesetze-im-internet.de/ustg_1980/__14.html); [Spanish Royal Decree 1619/2012, art. 6](https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696) (consolidated text of 31 March 2026); [French General Tax Code, annex II, art. 242 nonies A](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050811276) (version in force since 1 January 2025). Cited without a link: Italian DPR 633/1972, art. 21 (Normattiva, text in force until 31 December 2026); Portuguese VAT Code, art. 36 (Portal das Finanças); IRS page “What kind of records should I keep” (updated 3 August 2026). All read on 11 November 2026. French rules on credit notes and separate series: Entreprendre Service Public page on mandatory invoice details (checked 11 August 2026) and BOFiP BOI-TVA-DECLA-30-20-20-10 (checked 14 October 2026).

### [NDA Generator: Mutual or One-Way Non-Disclosure Agreement](https://kristools.com/calculator/nda-generator)

**What the generated text contains**

- A broad definition of confidential information: technical, financial, commercial, source code, know-how, disclosed in writing, orally or electronically.
- Obligations: no disclosure without written consent, use only for the project, sharing only with employees and advisers involved, protection equal to one's own sensitive data.
- Three exceptions: public domain, prior knowledge, legal obligation to disclose.
- A term of 1, 2, 3, 5 or 10 years, counted from the last disclosure of information.
- Return or destruction of documents on written request.
- French law and the courts within the jurisdiction of the court of appeal of the chosen city.

**Sources and dates:** trade secrets are defined in article [L151-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037266553) of the French Commercial Code, introduced by Act [2018-670](https://www.legifrance.gouv.fr/eli/loi/2018/7/30/JUSX1805103L/jo/texte) of 30 July 2018; protection requires, among other things, reasonable protective measures, which a confidentiality agreement can be part of. The template does not cite these articles (checked 14/10/2026).

### [Working Capital Calculator: DSO, DIO, DPO and Cash Cycle](https://kristools.com/calculator/working-capital-calculator)

**The tool's formulas**

- DSO (customer days) = receivables incl. VAT ÷ (annual revenue incl. VAT ÷ 365).
- DPO (supplier days) = trade payables incl. VAT ÷ (annual purchases incl. VAT ÷ 365).
- DIO (inventory days) = average inventory ÷ (annual purchases incl. VAT ÷ 365).
- Working capital = receivables + inventory − payables, also shown in days of revenue.
- Cash conversion cycle = DSO + DIO − DPO, each rounded to the day.
- Cash released = daily revenue incl. VAT × days of DSO saved.

**Sources and dates:** French Commercial Code, article L441-10, as presented on the [official Entreprendre Service-Public page on payment terms between businesses](https://entreprendre.service-public.gouv.fr/vosdroits/F23211), reviewed by the administration on 7 August 2026; some sectors (transport, food…) have their own caps (checked 14/10/2026).

### [NPS Calculator: Net Promoter Score, CSAT and Satisfaction](https://kristools.com/calculator/nps-calculator)

**The two formulas**

- **NPS** = % promoters − % detractors, rounded to a whole number. Passives (7 and 8) count in total responses but neither for nor against. The question is "How likely are you to recommend us to a friend or colleague?", scored from 0 to 10.
- **CSAT** = (4 responses + 5 responses) ÷ total responses × 100, to one decimal. The tool also shows the average rating out of 5, to two decimals.

**Sources and dates:** NPS categories and formula (promoters 9-10, passives 7-8, detractors 0-6) from Bain & Company's "[Measuring your Net Promoter Score](https://nps.bain.com/about/measuring-your-net-promoter-score/)" page; Net Promoter Score is a mark of Bain & Company, Fred Reichheld and NICE Systems. Thresholds in the evaluation grid are indicative, unverified values (checked 14/10/2026).

### [Business Travel Carbon Footprint & Offset Audit](https://kristools.com/calculator/business-travel-carbon-footprint)

**The formula**
Emissions (kg CO2e) = one-way distance × 2 for a return trip × mode factor × travellers (for cars, × number of vehicles: one per 5 travellers) + hotel nights × 14.5 × travellers. ADEME factors applied, in kg CO2e per km per person: high-speed train (TGV) 0.0023; short-haul flight (under 1,000 km) 0.2242 and long-haul flight (over 3,500 km) 0.1776, contrails included; petrol or diesel car 0.1106 and electric car 0.0121, manufacturing included. From this the tool derives tonnes emitted, a number of trees (emissions ÷ 25 kg absorbed per tree per year, rounded up) and an offset cost at the price per tonne you enter (€35 by default).

**Sources and dates:** transport factors published by the [Impact CO2](https://impactco2.fr/outils/transport) service of the French agency ADEME, consulted on 14/10/2026 (publication date not stated) (checked 14/10/2026).

### [Training ROI Calculator: Budget, Co-Funding and Salary Gain](https://kristools.com/calculator/training-roi-calculator)

**The formula**
Total cost = training price + exam fee. Funding = sum of the aids, capped at the total cost. Out-of-pocket = total cost − funding. Net monthly gain = gross raise × 0.76, a fixed ratio the tool uses to approximate contributions and income tax. Payback period = out-of-pocket ÷ net monthly gain; 3-year profit = net gain × 36 − out-of-pocket.

**Sources and dates:** [service-public.fr page on the personal training account](https://www.service-public.gouv.fr/particuliers/vosdroits/F10705) (updated 27/06/2026): 500 a year up to 5,000, 800 a year up to 8,000 for low-qualified employees, rules in force since 01/01/2019; [Decree No. 2026-234 of 30 March 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053742996): contribution raised from 103.20 to 150 for requests made from 02/04/2026, indexed every 1 January (checked on 14/10/2026).

### [Business Expense Report & Deductible VAT Manager](https://kristools.com/calculator/deductible-vat)

**Calculation**
For each line: net = gross ÷ (1 + rate) and VAT = gross − net. The tool then adds up the amount to reimburse the employee, the VAT the company can recover and the VAT it cannot.

**Sources and dates:** [French Tax Code (CGI), Annex II, Art. 206 IV](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047623534) (staff accommodation and passenger transport excluded); [CGI Art. 298, 4, 1°](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006309589) (fuel: 80% for passenger cars, petrol aligned with diesel on 1 January 2022); [mileage scale for 2025 income](https://www.service-public.gouv.fr/particuliers/actualites/A14686), unchanged from 2024 (checked 14/10/2026).

### [Earned Value Calculator: Cost Variance, EAC and CPI](https://kristools.com/calculator/earned-value-calculator)

**Formulas used**

- PV (planned value) = BAC × % progress planned to date; EV (earned value) = BAC × % actually completed.
- CPI = EV ÷ AC; SPI = EV ÷ PV. An index below 1 signals a cost overrun or a delay.
- EAC = BAC ÷ CPI: the rest of the project is assumed to run at the same efficiency as so far.
- VAC = BAC − EAC (negative = expected overrun); ETC = EAC − AC (still to spend).

**Sources and dates:** earned value definitions from the [Project Management Institute (PMI)](https://www.pmi.org/blog/earned-value-management): CPI, SPI, EAC = BAC ÷ CPI when future performance matches past performance, TCPI = (BAC − EV) ÷ (BAC − AC) (checked 14/10/2026).

### [B2B Cold Email Outreach Pipeline & ROI Simulator](https://kristools.com/calculator/cold-email-outreach)

**The calculation chain**
Each step is rounded to a whole number before the next: delivered = sends × deliverability; replies = delivered × reply rate; meetings = replies × meeting rate; demos held = meetings × show-up rate; deals = demos × close rate. Signed revenue = deals × average contract value (ACV). ROI = signed revenue ÷ tool cost; cost per demo = tool cost ÷ demos held. The open rate only feeds the open counter: replies are calculated on delivered emails.

**Sources and dates:** [Google's email sender guidelines for Gmail](https://support.google.com/a/answer/81126) and the [Yahoo Sender Hub best practices](https://senders.yahooinc.com/best-practices/), enforced since February 2024: SPF or DKIM for every sender, complaint rate below 0.3%; for bulk senders (more than 5,000 messages a day to Gmail), SPF, DKIM and a DMARC policy (p=none accepted) plus one-click unsubscribe for marketing messages (checked on 14/10/2026).

### [Business Travel vs Video Call Carbon Footprint Calculator](https://kristools.com/calculator/video-call-carbon-footprint)

**The formula**
In person = attendees × (round-trip distance × mode factor + nights × 14 kg). Video = attendees × duration × 0.05 kg. Emissions avoided = in person − video. Factors used, vehicle manufacturing included: high-speed train (TGV) 2.93 g CO₂e/km, short-haul flight 225 g/km per passenger (contrails included), petrol/diesel car 142 g/km, electric car 67.4 g/km.

**Sources and dates:** French environment agency (ADEME) factors published on Impact CO2: [TGV](https://impactco2.fr/outils/transport/tgv) and [short-haul flight](https://impactco2.fr/outils/transport/avion-courtcourrier) (Base Empreinte, version not stated on the page), [combustion car](https://impactco2.fr/outils/transport/voiturethermique) and [electric car](https://impactco2.fr/outils/transport/voitureelectrique) (2025 car footprint model) (checked 14/10/2026)

### [Amazon FBA Fee Calculator: Profit Margin, ROI, Break-Even](https://kristools.com/calculator/amazon-fba-fee-calculator)

**Formulas**

- Price excl. VAT = price incl. VAT ÷ (1 + VAT).
- Referral fee = price incl. VAT × category rate.
- **Net margin** = price excl. VAT − referral fee − FBA fee − storage − product cost − inbound shipping.
- Margin % = margin ÷ price excl. VAT; ROI = margin ÷ (product cost + shipping); break-even = ad budget ÷ unit margin, rounded up.

**Sources and dates:** [Fulfilment by Amazon rate card for amazon.fr](https://m.media-amazon.com/images/G/02/sell/images/260630-FBA-Rate-Card-FR1.pdf) (local FBA, France column), amounts in force since 1 February 2026 (parcels since 15 December 2025) and carried over in the rate card dated 1 July 2026; 1.5% fuel and logistics surcharge since 17 April 2026; storage at €27.54 per m³ per month from January to September, €52.20 from October to December. Referral fees: [Pricing page on sell.amazon.fr](https://sell.amazon.fr/tarifs), home rates in force since 5 January 2026, clothing since 15 December 2025 (checked on 14/10/2026).

### [Vinted Fee Calculator (and Leboncoin): Seller Net Profit](https://kristools.com/calculator/vinted-fee-calculator)

**Formula**
**The buyer pays** = price + (fixed part + % × price) + shipping they cover.

**The seller receives** = price − any commission − shipping they cover. **Net profit** = amount received − purchase price.

**Sources and dates:** [Vinted price list](https://www.vinted.fr/pricelist), updated on 5 October 2026: fee paid by the buyer, generally 5% of the price + €0.70, VAT included, selling free for private sellers. Leboncoin help centre, [article on secure transaction fees](https://assistance.leboncoin.info/hc/fr/articles/360000036020-Acheteur-combien-co%C3%BBte-la-Transaction-s%C3%A9curis%C3%A9e) (last edited on 27 July 2026): €0.70 + 5% of the price with delivery, €1.99 cap for in-person handovers between private users, free for sellers (checked on 14/10/2026).

### [Volumetric Weight Calculator: L×W×H / 5000 (DHL, UPS)](https://kristools.com/calculator/volumetric-weight-calculator)

**Formula**
**Volumetric weight (kg)** = L × W × H (cm) ÷ divisor. **Billable weight** = max(volumetric weight, actual weight). A divisor of 5000 means counting 200 kg per m³; 6000 gives 167 kg/m³, 4000 gives 250 kg/m³ and 3000 gives 333 kg/m³.

**Sources and dates:** help pages of [DHL Express](https://www.dhl.com/en/tools/volumetric_weight_express.html) (L × W × H ÷ 5000), [UPS](https://www.ups.com/vn/en/support/shipping-support/shipping-dimensions-weight) (volume in cm³ divided by 5,000) and [FedEx](https://www.fedex.com/en-cn/customer-support/faq/invoices-and-payments/fees-and-charges/calculate-dimensional-weight.html) (divided by 5,000, standard density in cm³ per kg), consulted on 14/10/2026. The 6000 cm³/kg air ratio comes from IATA's paid tariff rules (TACT), not consulted: indicative value, not verified. For road freight, DHL publishes rate cards using 4000 as well as a 333 kg/m³ benchmark: the tool's 4000 is indicative (checked on 14/10/2026). Consulted on 22/10/2026: the [UPS US](https://www.ups.com/us/en/support/shipping-support/shipping-dimensions-weight) page (139 for Daily Rates, 166 for Retail Rates, in inches and pounds), the FedEx page cited above (139 in³/lb and 305 in³/kg for measurements in inches) and the [DPD Germany FAQ](https://dpd.com/de/en/faq/was-ist-das-volumengewicht-und-wie-berechne-ich-es) (L × W × H ÷ 5000 for DPD Express parcels).

### [Cuota autónomos 2026 calculator: self-employed fees in Spain](https://kristools.com/calculator/self-employed-fees-in-spain)

**The formula**
Monthly earnings = (income − deductible expenses, excluding the cuota) × (1 − 7%) ÷ 12, or × (1 − 3%) for a company-owner autónomo. The bracket sets a minimum and maximum base; you pick a base in that range. Cuota = base × 31.50%: 28.30% common contingencies, 1.30% occupational risks, 0.90% cessation of activity, 0.10% training and 0.90% MEI.

**Sources and dates:** 2026 brackets, bases and rates: [Orden PJC/297/2026 of 30 March 2026, arts. 18 and 37](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-7296), in force from 01/01/2026; 2025 tables extended and €5,101.20 maximum base: [Real Decreto-ley 3/2026, art. 3](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-2548); tarifa plana: [Ley 20/2007, art. 38 ter](https://www.boe.es/buscar/act.php?id=BOE-A-2007-13409); 7% or 3% generic expenses: art. 308.1.c LGSS (checked on 15/10/2026). The €80 tarifa plana for 2026 is not confirmed by an official source: indicative value.

## Home and renovation (35 tools)

### [Rental Yield Calculator France: Net, After-Tax, LMNP](https://kristools.com/calculator/rental-yield-calculator)

**The formulas used**

- **Total project cost** = price + works + furniture + notary fees, set at a flat 7.5% of the price (modelled on French purchase costs for existing homes).
- **Gross yield** = monthly rent × 12 ÷ purchase price (no fees or works).
- **Net yield** = (annual rent − non-recoverable charges × 12 − property tax − 5% of rent for vacancy and upkeep) ÷ total project cost.
- **Monthly payment**: standard annuity on the amount borrowed (total cost − down payment), M = C × r ÷ (1 − (1 + r)−n), where r is the monthly rate and n the number of months.
- **Monthly cash flow** = rent − charges − property tax ÷ 12 − loan payment.

**Sources and dates:** 7.5% is a rough figure for French purchase costs on existing homes. France's 2025 Finance Act ([law no. 2025-127 of 14 February 2025, art. 116](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000051169081)) lets départements raise their transfer tax rate from 4.5% to 5% for deeds signed from 1 April 2025 to 31 March 2028, except for first-time buyers; transfer taxes then reach about 6.32% of the price and total costs approach 8%. The 3.9% default loan rate is indicative, not verified (checked 14/10/2026).

### [Rent vs Buy Calculator by State: When Buying Wins](https://kristools.com/calculator/rent-vs-buy-calculator)

**Method**

- **Buyer:** borrows price + closing costs − down payment over a term equal to the horizon (30 years in the US version). Net worth is the home value, which grows each year, minus the outstanding loan, minus selling costs and capital gains tax when those options are on.
- **Renter:** starts with the down payment invested, the same initial outlay as the buyer. Each year they add (or withdraw) the gap between the monthly cost of owning (loan payment, property tax, HOA fees, maintenance, PMI) and their rent, then the whole pot earns the chosen return.

**Sources (read on 27/10/2026):** [gov.uk, Stamp Duty Land Tax: residential property rates](https://www.gov.uk/stamp-duty-land-tax/residential-property-rates) (rates for transactions from 1 April 2025, per HMRC's policy paper of 28 November 2022); [ONS, Private rent and house prices, UK: October 2026](https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/october2026); [Bank of England, Money and Credit, August 2026](https://www.bankofengland.co.uk/statistics/money-and-credit/2026/august-2026) (29 September 2026); [gov.uk, Council Tax levels set by local authorities in England 2026 to 2027](https://www.gov.uk/government/statistics/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027) (25 March 2026); [gov.uk, Tax when you sell your home](https://www.gov.uk/tax-sell-home).

### [Mortgage Calculator: Monthly Payment and Amortization](https://kristools.com/calculator/mortgage-calculator)

**Formula**
Standard loan: M = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the amount borrowed (price − down payment), r the nominal annual rate ÷ 12 and n the term in months. Monthly insurance is P × insurance rate ÷ 12: it is based on the initial principal and stays fixed for the whole loan.

**Sources and dates:** [decision of the French High Council for Financial Stability (HCSF) of 29 September 2021](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000044178669) on mortgage lending conditions (Official Journal of 10 October 2021), applicable to loans disbursed from 1 January 2022; that the thresholds still apply in 2026 is not verified against an official text (checked 14/10/2026)

### [French Borrowing Power Calculator: Mortgage Capacity (35%)](https://kristools.com/calculator/french-borrowing-power-calculator)

**The formula**
Maximum payment = net income × 35% − existing loan payments. Capacity = payment × (1 − (1 + r)^−n) / r, with r = annual rate / 12 and n the number of months. The total budget adds your down payment to that capacity.

**Sources and dates:** [French High Council for Financial Stability (HCSF) decision no. D-HCSF-2021-7 of 29 September 2021](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000044178669), legally binding since 1 January 2022: maximum debt-service ratio of 35% of net income, borrower insurance included, and a maximum term of 25 years (27 years with a deferral of up to 2 years, for example for off-plan purchases or new builds). Rules kept unchanged by the HCSF in 2026. (checked 14/10/2026)

### [French Notary Fees Calculator: Transfer Tax and Costs](https://kristools.com/calculator/french-notary-fees-calculator)

**The formula used**
The tool adds four items, plus the loan guarantee if you enter a loan amount:

- **Transfer duties** = price × 6.32% for an existing home (the increased rate most départements have applied since 1 April 2025), 5.80% for a first-time buyer or in a département that kept its rate, 5.09% at the reduced rate, or price × 0.715% for a new build.
- **Notary emoluments**: 3.870% up to €6,500, 1.596% from €6,500 to €17,000, 1.064% from €17,000 to €60,000, 0.799% above, plus 20% VAT.
- **Other costs** (disbursements, formalities): flat €1,200 for an existing home, €600 for a new build.
- **Land registry security contribution** = 0.10% of the price excluding furniture, at least €15.

**Sources and dates:** notary sale fee scale in the French Commercial Code, 2021 tariff extended until 29 February 2028 by [an order published on 28 February 2026](https://www.legifrance.gouv.fr/eli/arrete/2026/2/25/ECOC2604872A/jo/texte) (notaires.fr); French Finance Act for 2025 ([Law 2025-127 of 14 February 2025, article 116](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000051169081)), increase allowed from 1 April 2025 ([service-public.gouv.fr](https://www.service-public.gouv.fr/particuliers/actualites/A18183)); French General Tax Code, article 879, for the land registry security contribution (checked 14/10/2026).

### [French Rental Cash Flow Calculator (Net-Net, LMNP)](https://kristools.com/calculator/french-rental-cash-flow-calculator)

**Sources and dates:** 18.6% social levies on furnished lettings, French Social Security Financing Act for 2026 ([Act 2025-1403 of 30 December 2025, article 12](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000053226452)), from 2025 income, confirmed by [impots.gouv.fr](https://www.impots.gouv.fr/particulier/questions/je-donne-un-bien-en-location-dois-je-payer-des-prelevements-sociaux) (page updated 17 July 2026); 50% micro-BIC allowance for long-term furnished lettings, [impots.gouv.fr](https://www.impots.gouv.fr/particulier/les-regimes-dimposition) (updated 8 April 2026) (checked 14/10/2026)

### [French Heating Power Calculator by Volume and DPE Rating](https://kristools.com/calculator/french-heating-power-calculator)

**Formula**
Power (W) = volume (floor area × ceiling height) × insulation coefficient × climate factor × temperature factor. The coefficient depends on the class you pick: 20 W/m³ (A), 25 (B), 32 (C), 40 (D), 48 (E), 58 (F), 70 (G). The climate factor is 0.9 in a mild zone, 1 in a temperate zone and 1.2 in a cold zone. The temperature factor adds 5% per degree above 19 °C and removes 5% per degree below. The number of 1,000 W radiators is rounded up.

**Sources and dates:** [French Energy Code, article R241-26](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031748167): heating limited to an average of 19 °C in homes, in force since 1 January 2016 ([decree no. 2015-1823](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000031738398)); RE2020 environmental regulation, applicable to homes whose building permit was filed from 1 January 2022 ([decree no. 2021-1004](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043877196)) (checked on 14/10/2026).

### [French Carrez Law Calculator: Floor Area (loi Carrez)](https://kristools.com/calculator/french-carrez-law-calculator)

**Calculation rule**
For each room you enter the floor area and the part with a ceiling height below 1.80 m. The tool keeps: Carrez area = floor area − area under 1.80 m. Spaces ticked as "excluded" (balcony, terrace, cellar, garage, open loggia) count towards the floor area but not towards the Carrez area. The gap between the two totals is the area not counted.

**Sources and dates:** [French Act no. 96-1107 of 18 December 1996 on the protection of buyers of co-ownership units](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000196731); decree no. 67-223 of 17 March 1967, [article 4-1](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006488230) (exclusion of parts under 1.80 m high and of walls, partitions, steps, ducts and reveals) and [article 4-2](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006488239) (units under 8 m² not counted), in force since 29 May 1997; [Act no. 65-557 of 10 July 1965, article 46](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000029946555): price reduction if the real area is more than one twentieth below the area in the deed, claim to be brought within one year (version in force since 22 December 2014) (checked on 14/10/2026).

### [Energy Renovation Payback Calculator with Grants](https://kristools.com/calculator/energy-renovation-payback-calculator)

**Calculation method**
Net cost = cost of works − grants entered. First-year saving = current heating bill × expected saving percentage. The tool then simulates 30 years: the annual saving grows each year by the energy price increase, and the payback period is the first year in which the cumulative saving reaches the net cost. Beyond 30 years it shows "> 30".

**Sources and dates:** [Anah guide "Financial aid in 2026"](https://www.anah.gouv.fr/document/guide-des-aides-financieres-0226) (September 2026): MaPrimeRénov' for major renovations covers 80, 60, 45 or 10% of the pre-tax cost depending on income, capped at €30,000 excl. VAT (2-class gain) or €40,000 (3 classes or more), for homes rated E, F or G, and cannot be combined with CEE energy-saving bonuses; [the scheme reopened on 23 February 2026](https://www.anah.gouv.fr/presse/reouverture-du-guichet-des-aides-de-l-anah-priorite-aux-projets-de-renovation-de-qualite) after the 2026 Finance Act (checked on 14/10/2026).

### [US BRRRR Calculator: Refinance Cash-Out and PMI Removal](https://kristools.com/calculator/us-brrrr-calculator)

**Formulas**

- Total investment = purchase price + rehab + closing costs.
- New loan = ARV × LTV; cash pulled out = new loan − refinance costs; capital left in = total investment − cash pulled out.
- Payment on a 30-year fixed loan: M = P × i ÷ (1 − (1 + i)−360), with i = annual rate ÷ 12.
- Expenses = property tax ÷ 12 + insurance ÷ 12 + management and capex reserve as % of rent.
- Cash-on-cash = annual cash flow ÷ capital left in; if that capital is zero or negative, the tool shows an infinite return.

**Sources and dates:** [Homeowners Protection Act](https://www.govinfo.gov/content/pkg/USCODE-2021-title12/html/USCODE-2021-title12-chap49.htm) of 1998 (12 U.S.C. 4901 and 4902): PMI cancellation on request when the balance reaches 80% of original value, automatic termination at 78% based on the original schedule, at the latest at the loan midpoint; original value is the lesser of the sales price and the appraised value, or the refinance appraisal (checked on 14/10/2026).

### [EU Energy Performance Certificate (DPE) Renovation Auditor](https://kristools.com/calculator/eu-energy-performance-certificate)

**Calculations**

- **Class:** from the consumption entered, using the official thresholds: A below 70, B from 70 to under 110, C 110 to under 180, D 180 to under 250, E 250 to under 330, F 330 to under 420, G from 420.
- **Bill:** consumption × floor area × price per kWh; the target is the middle of the chosen class (145.5 kWh/m² for C, the average of 111 and 180).
- **Works:** loft insulation €45/m², walls €90/m², heat pump €13,500, windows €7,500, ventilation €2,800.
- **Grants:** 70, 50, 35 or 15% of the total cost depending on income.
- **Payback:** net cost ÷ annual saving, without inflation. Green value = floor area × €3,200/m² × 10%.

**Sources and dates:** [French Act of 6 July 1989, article 6](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037670751/): a decent home must be rated F or better since 1 January 2025, E or better in 2028, D or better in 2034, timetable unchanged at 14/10/2026; [order of 31 March 2021 on the DPE](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000043353335), thresholds in force since 1 July 2024; [order of 13 August 2025](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052134589): electricity conversion factor of 1.9 since 1 January 2026; [Anah 2026 guide](https://www.anah.gouv.fr/document/guide-des-aides-financieres-0226): MaPrimeRénov' at 80, 60, 45 or 10% of the pre-tax cost, within caps (checked on 14/10/2026).

### [Property Transfer Tax in Europe: Notary Fees by Country](https://kristools.com/calculator/property-transfer-tax-in-europe)

**The formula**
Estimated fees = price × country rate. The rate depends on the property type (existing or new) and, for Italy and Belgium, on use: an existing main home drops to 4% in Italy and 12% in Belgium. The amount is then split 78% into duties and taxes and 22% into notary, registry and disbursements, whatever the country.

**Sources and dates:** average country rates used by the tool: indicative values, not verified. Wallonia: 3% for a sole owner-occupied home since 1 January 2025 ([wallonie.be](https://www.wallonie.be/fr/vivre-en-wallonie/habitat-et-energie/fiscalite-immobiliere)); Flanders: 2% for a sole own home since 1 January 2025 ([notaire.be](https://www.notaire.be/immobilier/acheter-et-vendre-un-bien-immobilier/les-frais-lies-lachat/droits-denregistrement-en-region-flamande)); France: département duty may rise to 5% since 1 April 2025, [Law 2025-127, article 116](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000051169081) ([service-public.gouv.fr](https://www.service-public.gouv.fr/particuliers/actualites/A18183)) (checked 14/10/2026).

### [EU Golden Visa & Tax Residency Regime Simulator](https://kristools.com/calculator/eu-golden-visa)

**What the tool calculates**
For an investment programme, it checks budget ≥ threshold. For a passive-income visa, it requires the monthly minimum × (1 + 0.5 per additional person). Application fees are estimated at €8,000 plus €2,500 per family member. The worldwide income field is not used in any calculation, and the Italian flat tax has no eligibility check.

**Sources and dates:** Spain: [Organic Law 1/2025](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-76) (effective 3 April 2025); [Royal Decree 1155/2024, article 62](https://www.boe.es/buscar/act.php?id=BOE-A-2024-24099) (400% of IPREM plus 100% per family member, in force 20 May 2025), IPREM of €600; Portugal: [Decree-Law 139/2025](https://files.diariodarepublica.pt/1s/2025/12/24900/0001400016.pdf) (minimum wage of €920 from 1 January 2026; D8 visa: four minimum wages according to the Ministry of Foreign Affairs), Organic Law 1/2026 (citizenship, 19 May 2026); Greece: Law 5100/2024, article 64 (5 April 2024); Italy: [Law 199/2025, article 1, paragraph 26](https://www.gazzettaufficiale.it/eli/id/2025/12/30/25G00212/SG) (1 January 2026); France: [CESEDA, article R421-33-2](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051738731) (€30,000, 16 June 2025) and Civil Code, article 21-17 (5 years) (checked on 14/10/2026).

### [US Mortgage Refinance Breakeven & Discount Points Optimizer](https://kristools.com/calculator/us-mortgage-refinance-breakeven)

**How it is calculated**
One point costs 1% of the new loan amount and cuts the rate by 0.25 percentage point by default, a value you can set to match your lender's pricing (1% rate floor). Both payments follow the amortising loan formula over the chosen term (15, 20 or 30 years): M = C × i × (1 + i)n ÷ ((1 + i)n − 1), where i is the annual rate divided by 12. Break-even = (fixed costs + cost of points) ÷ monthly saving. Net gain after 5 years, 10 years or the full term = monthly saving × number of months − total cost.

**Sources and dates:** under [IRS Publication 936](https://www.irs.gov/publications/p936) (2025 edition, for 2025 returns), points paid to refinance a mortgage are generally not deductible in full in the year paid; they are deducted over the life of the loan, except the part related to improving your main home (checked on 14/10/2026).

### [US Cost Segregation Calculator with Bonus Depreciation](https://kristools.com/calculator/us-cost-segregation-calculator)

**How it is calculated**
Depreciable basis = price × (1 − land share). Without a study, the tool depreciates it straight-line over 39 years (commercial) or 27.5 years (residential rental). With a study, it carves out a percentage of 5-year personal property and a percentage of 15-year land improvements. On these two blocks, year 1 adds the bonus at the chosen rate and, on the remainder, the first-year MACRS rate under the half-year convention: 20% for 5-year and 5% for 15-year property. The rest of the structure stays straight-line. Tax saving = deduction × the marginal rate you enter.

**Sources and dates:** 27.5-year (residential rental) and 39-year (nonresidential) recovery periods from [IRS Publication 946](https://www.irs.gov/publications/p946), 2025 edition; 100% bonus depreciation made permanent by [P.L. 119-21](https://www.govinfo.gov/app/details/PLAW-119publ21) of 4 July 2025 for property acquired after 19 January 2025, with an election for 40% in the first tax year ending after that date; 40% for property acquired before 20 January 2025 and placed in service in 2025 (Publication 946; [IRS Notice 2026-11](https://www.irs.gov/pub/irs-drop/n-26-11.pdf), announced 14 January 2026) (checked on 14/10/2026).

### [Real Estate Cap Rate, DSCR & Cash-on-Cash Return Calculator](https://kristools.com/calculator/real-estate-cap-rate)

**Formulas used**

- Effective income = rent × 12 × (1 − vacancy).
- Operating expenses = property tax + non-recoverable condo fees + landlord insurance + management and maintenance reserve, as % of effective income.
- NOI = effective income − operating expenses, before debt and tax.
- Cap rate = NOI ÷ (price + acquisition costs + renovation).
- Debt service = (amortizing loan payment + borrower insurance) × 12, with insurance = annual rate × amount borrowed.
- DSCR = NOI ÷ debt service; cash-on-cash = (NOI − debt service) ÷ down payment; GRM = price ÷ annual gross rent.

**Sources and dates:** 35% debt-to-income cap including insurance and 25-year maximum term, French High Council for Financial Stability decision [D-HCSF-2021-7](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000044178669) of 29 September 2021, applicable to loans disbursed since 1 January 2022 (checked 14/10/2026).

### [Airbnb vs Long-Term Rental Calculator: Yield and Cash Flow](https://kristools.com/calculator/airbnb-vs-long-term-rental-calculator)

**Formulas**

- Nights booked = 365 × occupancy rate, rounded. Gross income = nights × average nightly rate. Cleaning fees are treated as passed on to guests and excluded from income.
- Costs = platform commission + management fee (as % of gross income) + utilities × 12 + property tax.
- Standard lease: rent × 12 − property tax − 8% management fee.
- Monthly cash flow = annual net income ÷ 12 − loan payment. Net yield = annual net income ÷ property price.

**Sources and dates:** French Tourism Code, [article L324-1-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042070525) as amended by Act no. 2024-1039 of 19 November 2024: a main residence may be let for at most 120 days a year, a cap that municipalities can lower to 90 days since 1 January 2025; [impots.gouv.fr](https://www.impots.gouv.fr/particulier/questions/je-suis-proprietaire-dune-location-meublee-de-tourisme-quel-est-le-nouveau): micro-BIC regime for unclassified furnished tourist lets limited to €15,000 of income with a 30% allowance from 2025 income; [Airbnb Help Centre](https://www.airbnb.com/help/article/1857): single host-only service fee of 15.5% for most hosts, rolled out in 2026, used as the default rate (checked on 14/10/2026).

### [Property Capital Gains Tax Calculator for France](https://kristools.com/calculator/property-capital-gains-tax-calculator)

**Sources and dates:** rates, allowances and flat rates, French General Tax Code articles [150 U](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053544910) to 150 VH and 200 B, [service-public sheet F10864](https://www.service-public.gouv.fr/particuliers/vosdroits/F10864) (checked 15 April 2026); surtax under article 1609 nonies G; social levies kept at 17.2% on property gains, outside the 2026 increase (checked 14/10/2026)

### [Debt-to-Income Ratio Calculator: 35% Cap and Living Budget](https://kristools.com/calculator/debt-to-income-ratio-calculator)

**What is calculated**

- **Income counted:** both borrowers' net salaries + 70% of gross rental income + other income.
- **Charges:** existing loans, maintenance paid, the new mortgage payment and borrower insurance. Current rent is not counted, since it ends with the purchase.
- **Living budget:** income − loan charges, compared with a benchmark of 950 per adult and 400 per child.
- **Payment jump:** new payment including insurance − current rent.
- **Remaining headroom:** 35% of income − existing charges, converted into a loan amount over 25 years at 3.5%.The gauge is green up to 33%, amber between 33 and 35%, red above.

**Sources and dates:** French High Council for Financial Stability (HCSF) decision no. [D-HCSF-2021-7](https://www.economie.gouv.fr/hcsf/mesures/mesure-relative-loctroi-de-credits-immobiliers) of 29 September 2021, legally binding since 1 January 2022: maximum debt-service ratio of 35% of net income, borrower insurance included, maximum term of 25 years (27 years with a deferral of up to 2 years). Rules kept unchanged by the HCSF in 2026. (checked 14/10/2026)

### [Mortgage Refinance Calculator: Break-Even and Total Savings](https://kristools.com/calculator/mortgage-refinance-calculator)

**Formulas used**
Both monthly payments (principal and interest, insurance excluded) follow the fixed-rate amortising loan formula: M = C × i × (1 + i)n ÷ ((1 + i)n − 1), where i is the annual rate divided by 12 and n the number of months. The new principal is the outstanding balance, plus the fees if you roll them into the loan and any cash-out amount. The break-even point is fees ÷ monthly saving, rounded up to the next month. Total savings compare the interest still due on the current loan with the interest on the new loan plus the fees.

**Sources and dates:** under French law, the early repayment penalty on a home loan cannot exceed six months of interest on the repaid capital at the loan's average rate, nor 3% of the outstanding balance (Consumer Code, [article R313-25](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032807572/), wording from decree 2016-884, in force since 1 July 2016); no penalty is due when the repayment follows the sale of the home after a job relocation, job loss or death (service-public.gouv.fr, [sheet F1669](https://www.service-public.gouv.fr/particuliers/vosdroits/F1669)) (checked on 14/10/2026).

### [Home Remodel ROI Calculator: Renovation Cost Recouped](https://kristools.com/calculator/home-remodel-roi-calculator)

**The formula**
Value added = project cost × recoup rate ÷ 100. Net cost = cost − value added, floored at 0 when the rate exceeds 100%. New home value = current value + value added; the percentage increase = value added ÷ current value.

**Sources and dates:** Cost vs Value Report (Remodeling and JLC, Zonda), US national averages. The minor kitchen, garage door, bathroom and roofing rates match the [2023 edition](https://www.jlconline.com/cost-vs-value/2023/); the major kitchen, heat pump, deck and basement rates could not be traced to an edition and are indicative, unverified values. The 2025 edition reports much higher rates for some projects (garage door 268%, minor kitchen 113%, figures taken from press summaries, indicative and not checked against the report); the tool has not been updated yet (checked 14/10/2026).

### [LMNP Real vs Micro-BIC Furnished Rental Tax Simulator](https://kristools.com/calculator/furnished-rental-tax-simulator)

**The tool's two calculations**

- **Micro-BIC**: tax = annual rent × 50% × (marginal rate + social levies).
- **Real regime**: profit = rent − (condominium fees + property tax + loan interest + landlord insurance + accountant). Annual depreciation = (purchase price + notary fees + works) × (1 − land share) ÷ 25 + furniture ÷ 6. Depreciation used never exceeds the profit; the excess is carried forward with no time limit.

**Sources and dates:** 18.6% social levies on furnished rental income, French Social Security Financing Act for 2026 ([Act 2025-1403 of 30 December 2025, article 12](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000053226452)), from 2025 income; micro-BIC ceilings and allowances for 2025 income, [impots.gouv.fr](https://www.impots.gouv.fr/particulier/les-regimes-dimposition) (page updated 8 April 2026); repeal of the accounting-fee reduction (article 199 quater B CGI) by the [2025 Finance Act, article 11](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000051168072), from 2025 income; depreciation add-back, 2025 Finance Act, [article 84](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000051168884), sales from 15 February 2025 (checked 14/10/2026)

### [City Center vs Suburbs Rent & Commute Calculator](https://kristools.com/calculator/city-center-vs-suburbs)

**Sources and dates:** French Labour Code, article [R3261-1](https://code.travail.gouv.fr/code-du-travail/r3261-1): employers pay 50% of public transport passes, in force since 1 January 2009; [Île-de-France Mobilités](https://www.iledefrance-mobilites.fr/titres-et-tarifs/detail/forfait-navigo-mois): monthly Navigo pass at €90.80 from 1 January 2026, for comparison with the €95 used by the tool (checked on 14/10/2026).

### [Concrete Mix Calculator: Cement Bags, Sand & Gravel](https://kristools.com/calculator/concrete-mix-calculator)

**The formula**
Volume = length × width × thickness (in m), plus the waste margin. Cement (kg) = volume × dosage (kg/m³). Bags = cement ÷ bag weight, rounded up. Sand and gravel = volume × ratio (L/m³). Water = cement × w/c ratio.

**Sources and dates:** [Lafarge L’Original product sheet](https://lafarge.fr/sites/france/files/docs/lafarge_fiche_produit_loriginal_a4_06-24.pdf), CEM II/B-LL 32.5 R cement (June 2024); Vicat Performat product sheet (October 2025); standard [NF EN 206+A2/CN](https://www.boutique.afnor.org/en-gb/standard/nf-en-206-a2-cn/concrete-specification-performance-production-and-conformity-national-addit/fa211302/456716), December 2025 edition in force according to the AFNOR catalogue. The bulk densities used (1.5 kg/L for sand, 1.45 kg/L for gravel) are indicative values, not verified (checked on 14 October 2026).

### [Decking Joist Spacing Calculator: Span, Overhang, Boards](https://kristools.com/calculator/deck-calculator)

**Sources and dates:** [2021 International Residential Code, section R507](https://codes.iccsafe.org/content/IRC2021P2/chapter-5-floors), Tables R507.6 and R507.7, joist and cantilever values as reproduced in the [Anne Arundel County (Maryland) deck guide](https://www.aacounty.org/sites/default/files/2023-03/Deck_Guide.pdf) for the 2021 IRC; [TimberTech joist spacing guide](https://www.timbertech.com/ideas/deck-floor-joist-spacing/) (27 January 2020); French [timber deck guide](https://www.fnbois.com/wp-content/uploads/2020/06/Guide_Terrasse-FNB-LCB-ATB-ARBUST-FCBA_avec_liens_BD.pdf) (FNB, FCBA and others, March 2020) for NF DTU 51.4. Checked on 22 October 2026.

### [Slope Calculator: Percent, Degrees & Ratio Converter](https://kristools.com/calculator/slope-calculator)

**The formulas**

- tan θ = rise ÷ horizontal distance
- Slope (%) = tan θ × 100, and 1% = 1 cm per metre
- Angle (°) = arctan(slope % ÷ 100)
- Ratio 1:n with n = 100 ÷ slope (%)

**Sources and dates:** U.S. Access Board, [2010 ADA Standards for Accessible Design](https://www.access-board.gov/ada/), sections 403.3, 405.2 (with Table 405.2), 405.3 and 405.6, and its guides to [accessible routes](https://www.access-board.gov/ada/guides/chapter-4-accessible-routes/) and [ramps and curb ramps](https://www.access-board.gov/ada/guides/chapter-4-ramps-and-curb-ramps/), read on 22 October 2026. International Code Council, International Plumbing Code 2024, section 704.1 and Table 704.1 (the ICC text could not be accessed on 22 October 2026; values checked against secondary sources). Roof pitches and the conversion table are geometric conversions.

### [Stair Calculator: Blondel’s Rule, Riser & Tread Size](https://kristools.com/calculator/stair-calculator)

**The formula**
Number of steps n ≈ height ÷ 17 cm. Riser h = height ÷ n. Ideal tread g = 63 − 2h. Total run = g × (n − 1), because the top step is the landing. Angle = arctan(h ÷ g). If you enter an available run, it acts as a maximum: the tool keeps the ideal stair if it fits; otherwise it picks the number of steps whose 2h + g comes closest to 63 cm without exceeding that run, avoiding where possible a riser over 18 cm or a tread under 24 cm. When space is short, it shows the minimum run.

**Sources and dates:** French [arrêté du 20 avril 2017](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000034485459) on accessibility of ERP at construction, article 7-1 (applicable since 1 July 2017); [arrêté du 24 décembre 2015](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000031692481) on accessibility of new residential buildings, articles 6.1 and 12 (permits filed since 1 April 2016); versions in force on 14 October 2026 on Légifrance. Headroom: [FCBA/IRABOIS P.O.B. sheet 81.04 “Escaliers bois”](https://www.biblio-bois.info/document/fiche-pob-escaliers-fcba-irabois/), January 2015, page 1, based on standard XP P 21-211 (consulted on 28 October 2026). Blondel’s rule: a rule of practice from François Blondel’s Cours d’architecture (1675), with no regulatory force (checked on 14 October 2026).

### [Natural hazards in France by address: Géorisques lookup](https://kristools.com/calculator/natural-hazards-in-france)

**Sources and dates:** Géorisques API (French Ministry for Ecological Transition, BRGM), Etalab Open Licence, queried live; [GASPAR database on data.gouv.fr](https://www.data.gouv.fr/fr/datasets/base-nationale-de-gestion-assistee-des-procedures-administratives-relatives-aux-risques-gaspar/); [Service-Public.fr, risk statement](https://www.service-public.gouv.fr/particuliers/vosdroits/F12239) (checked on 14/10/2026)

### [French cadastral parcel lookup by address: number and area](https://kristools.com/calculator/french-cadastral-parcel-lookup)

**Sources and dates:** IGN, Parcellaire Express (PCI) via [API Carto, cadastre module](https://apicarto.ign.fr/api/doc/cadastre), Etalab Open Licence, queried live (checked on 14/10/2026)

### [Simulador crédito UVA: Argentina UVA mortgage calculator](https://kristools.com/calculator/argentina-uva-mortgage-calculator)

**The formula**
Loan in UVA = loan in pesos ÷ UVA value. Payment in UVA = loan × i ÷ (1 − (1 + i)−n), where i = TNA ÷ 12 and n = number of months. Payment in pesos in month k = payment in UVA × UVA in month k. The tool projects the UVA as UVA(k) = today's UVA × (1 + monthly inflation)k.

**Sources and dates:** [BCRA, Estadísticas monetarias API v4.0](https://www.bcra.gob.ar/apis-banco-central/); [Banco Nación, +Hogares mortgage loans](https://www.bna.com.ar/Personas/CreditosHipotecarios) (checked on 15/10/2026).

### [Simulador hipoteca Euribor: variable mortgage in Spain](https://kristools.com/calculator/variable-mortgage-in-spain)

**The formula**
Applied rate = Euribor + spread. Payment = C × i ÷ (1 − (1 + i)−n), where C is the outstanding balance, i the applied rate ÷ 12 and n the months left (French amortisation). The payment stays fixed until the next review, then the calculation starts again with the new Euribor.

**Sources and dates:** 12-month Euribor for September 2026 = 3.247%, [Banco de España resolution of 1 October 2026 published in the BOE](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-20519); ban on rate floors and non-negative interest: [Ley 5/2019, art. 21.3 and 21.4](https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814) (checked on 15/10/2026).

### [UK Stamp Duty Calculator 2026: SDLT for England and NI](https://kristools.com/calculator/uk-stamp-duty-calculator)

**Formula**
Each rate applies only to the part of the price inside its band, like a progressive tax. The tool adds up the bands and rounds the total down to the nearest pound.

**Sources and dates:** [GOV.UK, Stamp Duty Land Tax: residential property rates](https://www.gov.uk/stamp-duty-land-tax/residential-property-rates) (standard and first-time buyer rates in force since 01/04/2025); [GOV.UK, buying an additional residential property](https://www.gov.uk/guidance/stamp-duty-land-tax-buying-an-additional-residential-property) (5% surcharge and £40,000 threshold); [HMRC Autumn Budget 2024 policy paper](https://www.gov.uk/government/publications/stamp-duty-land-tax-increase-to-the-higher-rates-of-stamp-duty-land-tax-and-to-the-single-rate-payable-by-non-natural-persons) (rise from 3 to 5 points on 31/10/2024); 2% non-resident surcharge since 01/04/2021 (checked on 15/10/2026).

### [Drywall calculator: sheets, screws, tape and joint compound](https://kristools.com/calculator/drywall-calculator)

**Method**

- **Sheets to buy**: net area × (1 + waste) ÷ sheet area, rounded up.
- **Screws**: for a full sheet, framing members crossed (sheet length ÷ spacing + 1) × screws per member (sheet width ÷ screw spacing, rounded up, + 1), turned into a rate per square foot and applied to the net area.
- **Tape**: length of the joints in the layout, sheets laid horizontally with staggered butt joints.
- **Joint compound**: net area × coverage.

**Sources and dates:** [Knauf, BA13 glossary](https://knauf.com/fr-FR/knauf/glossaire/ba-13) (12.5 mm, 600 or 1,200 × 2,500 to 3,000 mm); [Knauf, BA13 board guide](https://knauf.com/fr-FR/knauf/materiaux-isolation-amenagement-interieur/plaque-de-platre/decouvrir-la-plaque-de-platre-ba13) (screws every 30 cm, 1 cm from the edge); [USG, fastener spacing](https://assemblies-tools.usg.com/content/usgcom/en/resource-center/faqs/1595.html) (12 in on ceilings, 16 in on walls); [USG, joint compound coverage](https://assemblies-tools.usg.com/content/usgcom/en/resource-center/faqs/1977.html) (two 4.5 gal pails per 1,000 sq ft); [USG, Sheetrock submittal WB1473](https://www.usg.com/content/dam/USG_Marketing_Communications/united_states/product_promotional_materials/finished_assets/sheetrock-gypsum-panels-regular-submittal-WB1473.pdf) (4 ft wide, 8 to 16 ft long, framing 16 in) (checked on 29/10/2026)

### [Borrowing power calculator for Australia: home loan limit](https://kristools.com/calculator/borrowing-power-calculator-australia)

**How the calculation works**

- Net income of each applicant: gross salary minus 2026-27 resident tax (nil up to $18,200, 15% up to $45,000, 30% up to $135,000, 37% up to $190,000, 45% above) and minus the 2% Medicare levy, reduced below $35,013.
- Monthly surplus: net income ÷ 12, minus living expenses, other repayments and 3% a month of your total credit card limits, even if you clear them.
- Assessment rate: loan rate plus at least 3 points (APRA).
- Borrowing power: the principal whose principal-and-interest repayment at the assessment rate equals the surplus.

**Sources and dates:** [Income Tax Rates Act 1986, Schedule 7, 2026-27 table (compilation of 1 July 2026)](https://www.legislation.gov.au/C2004A03348/2026-07-01/2026-07-01/text/original/epub/OEBPS/document_1/document_1.html); [Medicare Levy Act 1986, sections 6 and 7](https://www.legislation.gov.au/C2004A03351/2026-07-01/2026-07-01/text/original/epub/OEBPS/document_1/document_1.html); [APRA, APG 223 Residential Mortgage Lending (19 June 2025)](https://www.apra.gov.au/practice-guides/apg-223); [APRA, activation of debt-to-income limits (27 November 2025)](https://www.apra.gov.au/activation-of-debt-to-income-limits-as-a-macroprudential-policy-tool); RBA, table F6 Housing Lending Rates (September 2026); [ABS, Household Expenditure Survey 2015-16](https://www.abs.gov.au/statistics/economy/finance/household-expenditure-survey-australia-summary-results/latest-release) (checked 9 November 2026).

### [Wallpaper calculator: rolls, strips and pattern repeat](https://kristools.com/calculator/wallpaper-calculator)

**Method**

- **Cut length**: ceiling height plus a trim allowance of about 5 cm (2 in).
- **Roll length used per strip**: the cut length with a free match; with a straight match, the cut length rounded up to a whole number of repeats; with a drop match, that length plus the drop (a cautious assumption of this tool).
- **Strips per roll**: roll length ÷ length per strip, rounded down.
- **Full-height strips**: (wall length − width of openings) ÷ roll width, rounded up.
- **Short strips** above doors and above and below windows come from roll offcuts, each with one extra repeat to find the pattern.

**Sources and dates:** [Deutsches Tapeten-Institut, glossary](https://tapeten.de/wissenswertes/tapetenglossar) (EN 233 roll of 10.05 × 0.53 m, i.e. 5.33 m², 1.5% tolerance; straight match; half-repeat drop on every second strip; run number); [A.S. Création, hanging tips](https://www.as-creation.com/rat-hilfe/tapetenberatung/tapeziertipps) (height + 0.05 m; strip length divided by the repeat, rounded up, times the repeat); [A.S. Création, roll calculation](https://www.as-creation.com/rat-hilfe/tapetenberatung/tapetenbedarf-errechnen) (Euro roll, about 5 cm allowance, spare roll); [Rasch, wallpaper 941050](https://rasch.de/Vliestapete-in-Creme-tuerkis-Golden-Hour-941050/10-941050/) (1.06 × 10.0 m); [York Wallcoverings, double roll](https://yorkwallcoverings.com/products/deep-sea-toile-wallpaper) (20.5 in × 33 ft, about 56 sq ft) (checked on 21/11/2026)

## Health and sport (29 tools)

### [Water Intake Calculator: How Much Water to Drink a Day](https://kristools.com/calculator/water-intake-calculator)

**Formula**

- Total need = weight × 33 ml (woman) or 36 ml (man) + climate + exercise + situation + coffee or tea.
- Climate: +250 ml from 20 to 25 °C, +500 ml from 25 to 32 °C, +900 ml above.
- Exercise: 400, 700 or 1,000 ml per hour depending on intensity, up to 300 minutes a day.
- Pregnancy +300 ml, breastfeeding +700 ml; high-protein diet +300 ml.
- Coffee or tea: +100 ml per cup, from 0 to 15 cups a day.
- Water to drink = 80% of the total need, in 250 ml glasses rounded up. The tool also gives the equivalent in 500 ml and 750 ml bottles, to one decimal place.

**Sources and dates:** EFSA, opinion on dietary reference values for water (EFSA Journal 2010;8(3):1459), as reported in the [Summary of Dietary Reference Values, version 4, September 2017](https://www.efsa.europa.eu/sites/default/files/assets/DRV_Summary_tables_jan_17.pdf) and the [press release of 26 March 2010](https://www.efsa.europa.eu/en/press/news/nda100326); Manger Bouger (Santé publique France), [Water, essential to our health](https://www.mangerbouger.fr/manger-mieux/bien-manger-sans-se-ruiner/bien-manger-en-preservant-la-planete-sans-se-ruiner-c-est-possible/l-eau-indispensable-a-notre-sante-conseils-et-astuces-pour-s-hydrater) (updated 7 May 2026) (checked on 14/10/2026)

### [Cardiac Coherence Breathing Exercise: Guided 5-5 Timer](https://kristools.com/calculator/cardiac-coherence-breathing)

**Sources and dates:** [Lehrer P. M. and Gevirtz R., "Heart rate variability biofeedback: how and why does it work?", Frontiers in Psychology, 21/07/2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/); the "365" practice is a popular method with no official recommendation behind it. Checked on 14/10/2026.

### [IIFYM Macro Calculator: Protein, Carbs and Fat](https://kristools.com/calculator/iifym-macro-calculator)

**Rules applied**

- Goal: weight loss = need × 0.8; maintenance = need; muscle gain = need × 1.1 (rounded to the kcal).
- Protein / carbohydrate / fat profiles, as % of calories: balanced 30/40/30, low carb 40/20/40, high protein 45/35/20, keto 25/5/70.
- Grams = calories from the macronutrient ÷ 4 (protein, carbohydrate) or ÷ 9 (fat), each rounded separately.

**Sources and dates:** [Regulation (EU) No 1169/2011 on the provision of food information to consumers, Annex XIV](https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:32011R1169) (applicable since 13/12/2014): 4 kcal/g for carbohydrate and protein, 9 kcal/g for fat, 7 kcal/g for alcohol, 2 kcal/g for fibre; EFSA scientific opinions on dietary reference values for carbohydrates and dietary fibre and for fats, EFSA Journal 2010, 8(3) (cited in text, not consulted online). Checked on 14/10/2026.

### [Heart Rate Zone Calculator: Target Heart Rate (Karvonen)](https://kristools.com/calculator/heart-rate-zone-calculator)

**The calculation**

- Max HR = 220 − age, or 208 − 0.7 × age rounded with the Tanaka formula.
- Heart rate reserve = max HR − resting HR.
- Zone boundary = resting HR + reserve × percentage, rounded to the nearest beat. In % of max HR mode: boundary = max HR × percentage.
- Zones: 50-60% (warm-up, recovery), 60-70% (base endurance), 70-80% (aerobic), 80-90% (threshold), 90-100% (VO2 max, sprint).

**Sources and dates:** [Fox, Naughton and Haskell, Ann Clin Res, 1971](https://pubmed.ncbi.nlm.nih.gov/4945367/) (origin of 220 − age); [Karvonen, Kentala and Mustala, Ann Med Exp Biol Fenn, 1957](https://pubmed.ncbi.nlm.nih.gov/13470504/) (heart rate reserve); [Tanaka, Monahan and Seals, J Am Coll Cardiol, January 2001](https://pubmed.ncbi.nlm.nih.gov/11153730/). Zone percentages follow a common training convention, not a standard (checked 14/10/2026).

### [BMI Calculator: Body Mass Index and WHO Categories](https://kristools.com/calculator/bmi-calculator)

**Formula**
BMI = weight (kg) / height (m)². The tool rounds the result to one decimal and places it on a gauge running from 10 to 45.

**Sources and dates:** WHO adult definitions of overweight (BMI ≥ 25) and obesity (BMI ≥ 30), fact sheet updated on 7 October 2026 ([WHO, Obesity and overweight](https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight)); underweight threshold of 18.5 in the Global Health Observatory indicators ([WHO, Global Health Observatory, body mass index](https://www.who.int/data/gho/data/themes/topics/topic-details/GHO/body-mass-index)) (checked on 14/10/2026)

### [Calorie Calculator: BMR (Schofield), TDEE, Deficit, Macros](https://kristools.com/calculator/calorie-calculator)

**Sources and dates:** [Mifflin M. D., St Jeor S. T. et al., "A new predictive equation for resting energy expenditure in healthy individuals", Am J Clin Nutr, February 1990](https://pubmed.ncbi.nlm.nih.gov/2305711/); [Roza A. M., Shizgal H. M., "The Harris Benedict equation reevaluated: resting energy requirements and the body cell mass", Am J Clin Nutr, July 1984](https://pubmed.ncbi.nlm.nih.gov/6741850/); [Schofield W. N., "Predicting basal metabolic rate, new standards and review of previous work", Hum Nutr Clin Nutr, 1985](https://pubmed.ncbi.nlm.nih.gov/4044297/); [FAO/WHO/UNU, Human energy requirements (2004), chapter 5, tables 5.2 and 5.3](https://www.fao.org/4/y5686e/y5686e07.htm); [same report, chapter 4, tables 4.2, 4.3, 4.5 and 4.6](https://www.fao.org/4/y5686e/y5686e06.htm). Checked on 22/10/2026.

### [Pregnancy Due Date Calculator: Weeks and Key Dates](https://kristools.com/calculator/pregnancy-due-date-calculator)

**Calculations**

- Due date = last period + 280 days + (cycle − 28), cycle from 20 to 45 days.
- Estimated conception = last period + 14 days + (cycle − 28).
- Weeks = days elapsed since the last period ÷ 7.
- Trimester: 2nd from 13 completed weeks, 3rd from 27.
- Progress = days elapsed ÷ 280.

**Sources and dates:** French national health insurance (ameli), [Pregnancy: follow-up programme and first consultation](https://www.ameli.fr/assure/sante/devenir-parent/grossesse/grossesse-en-bonne-sante/grossesse/grossesse-soins-dentaires-dentiste-consultation) (updated 14 July 2026); ameli, [Monthly pregnancy follow-up from the 4th month](https://www.ameli.fr/assure/sante/devenir-parent/grossesse/grossesse-en-bonne-sante/grossesse/consultation-suivi-mensuel) (page dated 2 June 2026); Naegele's rule (280 days from the last period), cited in text (checked on 14/10/2026)

### [Caffeine Half-Life Calculator: Bedtime Cutoff for Sleep](https://kristools.com/calculator/caffeine-half-life-calculator)

**Formulas**

- Amount left from one drink at bedtime: N = N0 × 0.5^(Δt / T½), where Δt is the hours between the drink and bedtime.
- Residual caffeine = sum of what is left from every drink.
- Cut-off time = bedtime − 1.8 × T½; a drink taken then still leaves about 29% at bedtime.

**Sources and dates:** European Food Safety Authority scientific opinion on the safety of caffeine, published on 27 May 2015: up to 400 mg a day and 200 mg per single dose raise no concern for healthy adults, 200 mg a day during pregnancy, and a 100 mg dose close to bedtime may shorten sleep in some adults ([EFSA, Caffeine topic page](https://www.efsa.europa.eu/en/topics/topic/caffeine)) (checked on 14/10/2026)

### [Ovulation Calculator: Fertile Window, Next Periods, Due Date](https://kristools.com/calculator/fertility-calculator)

**Calculations**

- Ovulation = last period + (cycle − luteal phase), cycle from 21 to 40 days.
- Fertile window = ovulation − 5 days to ovulation + 1 day.
- Peak fertility = ovulation − 2 days to ovulation day.
- Next period = last period + cycle.
- Early test = ovulation + 11 days.
- Due date = last period + 280 days + (cycle − 28), Naegele's rule adjusted to cycle length.

**Sources and dates:** NHS, [Periods and fertility in the menstrual cycle](https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/) (reviewed 5 January 2023); French national health insurance (ameli), [Natural methods of contraception](https://www.ameli.fr/assure/sante/themes/contraception/methodes-naturelles-contraception) (updated 1 October 2025); ameli, [Medical assessment of infertility](https://www.ameli.fr/assure/sante/devenir-parent/concevoir-un-enfant/sterilite-pma-infertilite/bilan-medical-infertilite-sterilite) (updated 8 December 2025); ameli, [Pregnancy: follow-up programme and first consultation](https://www.ameli.fr/assure/sante/devenir-parent/grossesse/grossesse-en-bonne-sante/grossesse/grossesse-soins-dentaires-dentiste-consultation) (updated 14 July 2026); Naegele's rule (280 days from the last period), cited in text (checked on 14/10/2026)

### [Blood Pressure Calculator: AHA Category and Pulse Pressure](https://kristools.com/calculator/blood-pressure-calculator)

**Classification rule**
The worse of the two numbers decides. The tool checks in this order: systolic above 180 or diastolic above 120 (most severe category); ≥ 140 or ≥ 90 (stage 2); 130-139 or 80-89 (stage 1); 120-129 with a diastolic below 80 (elevated); otherwise normal.

**Sources and dates:** categories from the 2017 AHA/ACC guideline, unchanged on the AHA page last reviewed on 14 August 2025 ([American Heart Association, Understanding Blood Pressure Readings](https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings)); 2025 AHA/ACC high blood pressure guideline, target below 130/80 mmHg ([American College of Cardiology, overview of the 2025 guideline](https://www.acc.org/latest-in-cardiology/articles/2025/10/01/01/new-in-clinical-guidance-hbp)); 2024 ESC guidelines on elevated blood pressure and hypertension, cited without a link (checked on 14/10/2026)

### [Weight Loss Date Calculator: Calorie Deficit to Goal Weight](https://kristools.com/calculator/weight-loss-date-calculator)

**Calculation**

- Mifflin-St Jeor BMR, then TDEE = BMR × 1.2, 1.375, 1.55 or 1.725. Input is in pounds and inches by default; the maths runs in kilos.
- Target intake = TDEE − deficit (300, 500, 750 or 1,000 kcal), with a floor of 1,200 kcal (women) or 1,500 kcal (men).
- Days = (current weight − goal weight) × 7,700 ÷ real deficit (TDEE − target intake), rounded up; the date counts from today.
- Weekly loss = real deficit × 7 ÷ 7,700: 0.27 kg at 300 kcal, 0.45 kg at 500, 0.68 kg at 750, 0.91 kg at 1,000.
- Macros: high protein 40/30/30 (protein/carbs/fat), balanced 35/40/25, low carb 35/20/45.

**Sources and dates:** Mifflin et al., 1990; 7,700 kcal per kg convention (3,500 kcal per pound, Wishnofsky, 1958), discussed by Hall et al. (The Lancet, 2011); [ANSES, protein](https://www.anses.fr/fr/content/les-prot%C3%A9ines) (22/12/2025); [ANSES, fats](https://www.anses.fr/fr/content/les-lipides) (15/03/2021); [EFSA, protein](https://www.efsa.europa.eu/en/press/news/120209) (09/02/2012) (checked 14/10/2026).

### [Intermittent Fasting Schedule Calculator: 16:8, 18:6, OMAD](https://kristools.com/calculator/intermittent-fasting-schedule)

**Calculation**

- From the last meal: fast from the time entered to that time + fasting duration, then the eating window.
- From the first meal: eating window from the time entered to that time + window length, then the fast.
- Stages: start of fast + 4, 8, 12, 16 h, and + 20 h for protocols of at least 20 h.
- Table: time dinner ends + the protocol's fasting duration.
- 5:2: restricted days on the first day chosen and three days later; the other five days are normal.
- Alternate-day: one fast day in two from the first day chosen, over 14 days, because a 7-day week does not repeat identically.
- Daily protocols: 14/10, 16/8, 18/6, 20/4, 23/1 (OMAD) and 24/0 (24 h with no eating window). Weekly protocols: 5:2 and alternate-day.

**Sources and dates:**

### [Blood Alcohol Calculator (Widmark): BAC and Time to Sober Up](https://kristools.com/calculator/widmark-formula-calculator)

**The calculation**

- Pure alcohol (g) = volume (ml) × ABV ÷ 100 × 0.8; one standard drink counts as 10 g.
- Peak (g/L) = pure alcohol ÷ (weight × r), with r = 0.68 (men) or 0.55 (women) and weight floored at 35 kg.
- Linear rise to the peak, then a fixed drop of 0.12 g/L per hour.
- Wait = (current level − limit) ÷ 0.12; before the peak, time left to the peak + (peak − limit) ÷ 0.12. Breath alcohol = level ÷ 2 (2,000:1 ratio).

**Sources and dates:** [French Highway Code, art. R234-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006841515) (in force since 24/08/2019): 0.50 g/L, or 0.20 g/L for novice drivers; [GOV.UK, "The drink drive limit"](https://www.gov.uk/drink-drive-limit): 80 mg/100 ml (0.80 g/L) in England, Wales and Northern Ireland, 50 mg in Scotland; [NHTSA, "Lower BAC Limits"](https://www.nhtsa.gov/book/countermeasures-that-work/alcohol-impaired-driving/countermeasures/legislation-and-licensing/lower-bac-limits): 0.08 g/dL in every state except Utah, at 0.05 g/dL since 30/12/2018; [French road safety alcohol leaflet, April 2022](https://www.securite-routiere.gouv.fr/sites/default/files/2022-09/sr_alcool_depliant_bd_2022.pdf): 0.10 to 0.15 g/L/h, 10 g per drink. [NIAAA, "What Is A Standard Drink?"](https://www.niaaa.nih.gov/alcohols-effects-health/what-standard-drink) (updated December 2025): 14 g; NHS, "Calculating alcohol units" (reviewed 27/08/2024): 1 unit = 10 ml or 8 g; Spanish Ministry of Health (2022): 1 UBE = 10 g; 49 CFR § 40.3: grams of alcohol per 210 L of breath; § 24a StVG: 0.5 ‰ or 0.25 mg/L; Reglamento General de Circulación, art. 20: 0.5 g/L or 0.25 mg/L. Widmark (1932) (checked 14/10/2026, additions checked 22/10/2026).

### [Sunscreen Calculator: SPF, UV Index and Safe Exposure Time](https://kristools.com/calculator/sunscreen-calculator)

**Formulas**

- Time without sunscreen (min) = reference time × 10 / UV index, rounded. Reference time at UV 10: type I 10 min, II 15, III 20, IV 30, V 45, VI 60.
- Reflection: time divided by 1.25 (water), 1.20 (sand) or 1.80 (snow), with a 2-minute minimum.
- UVB filtered (%) = (SPF − 1) / SPF × 100. The "50+" option is computed as SPF 60.
- Reapplication: every 120 minutes, or 80 minutes when swimming or doing sport.

**Sources and dates:** WHO, Global solar UV index practical guide of 13 June 2002 ([WHO, Global solar UV index: a practical guide](https://www.who.int/publications/i/item/9241590076)) and UV index Q&A of 20 June 2022 ([WHO, Radiation: the ultraviolet (UV) index](https://www.who.int/news-room/questions-and-answers/item/radiation-the-ultraviolet-(uv)-index)); European Commission Recommendation 2006/647/EC of 22 September 2006 on the efficacy of sunscreen products (protection categories, "50+" for SPF 60 or more) and ISO 24444:2019, cited without a link and not verified online (checked on 14/10/2026)

### [Steps to km Calculator: Distance in Miles and Calories](https://kristools.com/calculator/steps-to-km-calculator)

**Formulas**

- Step length (cm) = height × 0.413 (women) or × 0.415 (men), then × 0.92 for a slow walk, × 1.10 for a brisk walk, × 1.35 for running. A measured or calibrated length (distance ÷ steps counted) is used as is.
- Distance (km) = steps × step length / 100,000; duration = distance / assumed speed (3.2, 4.8, 6.0 or 9.5 km/h), or derived from the cadence or actual duration in Expert mode.
- Gross calories = MET × weight (kg) × duration (h), using 2.8, 3.8, 4.8 and 9.0 MET by pace, interpolated for a measured speed (at least 2.0 MET; above 9.5 km/h, the slope of the ACSM running equation); net calories = (MET − 1) × weight × duration.
- Elevation gain: 0.009 kcal × weight × metres climbed (1.8 ml of oxygen per kg per metre, 5 kcal per litre; half when running) and, when walking, one extra hour per 600 m.

**Sources and dates:** MET values from the 2024 Adult Compendium of Physical Activities (walking at 2.0 to 3.9 mph: 2.8 to 4.8 MET; running at 5.5-5.8 mph: 9.0 MET) ([Compendium 2024, walking](https://pacompendium.com/walking); [Compendium 2024, running](https://pacompendium.com/running)); ACSM walking metabolic equation, Table 1 of Jang et al., Journal of Clinical Medicine, 2020 ([Jang et al., J Clin Med 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7356312/)); ACSM running equation (0.2 ml of oxygen per kg per metre), an indicative value not checked against a primary source; Naismith's rule (1892), an indicative value not checked against the original source; WHO Physical activity fact sheet of 26 June 2024 ([WHO, Physical activity](https://www.who.int/news-room/fact-sheets/detail/physical-activity)) (checked on 14/10/2026, ACSM on 21/10/2026)

### [Bike Gear Ratio Calculator: Development and Speed](https://kristools.com/calculator/bike-gear-ratio-calculator)

**Formulas**
Gear ratio = chainring teeth ÷ sprocket teeth. Development (m) = ratio × wheel circumference (mm) ÷ 1,000. Speed (km/h) = development × cadence × 60 ÷ 1,000.

**Sources and dates:** wheel circumferences from Garmin's "[Wheel Size and Circumference](https://www8.garmin.com/manuals/webhelp/edge520/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html)" table (700x23c 2,096 mm, 700x25c 2,105 mm, 700x28c 2,136 mm, 700x32c 2,155 mm, 700x38c 2,180 mm, 26 inch 2,068 mm, 29 x 2.2: 2,298 mm). The 10-51 cassette uses the tooth counts of the [Shimano XT CS-M8100-12](https://bike.shimano.com/en-SG/products/components/pdp.P-CS-M8100-12.html) (10-12-14-16-18-21-24-28-33-39-45-51). The 27.5 inch / 650b value and the 11-28, 11-34 and 11-32 cassettes are indicative and unverified (checked on 14/10/2026)

### [Race Time Predictor: Riegel Formula for Half and Marathon](https://kristools.com/calculator/race-time-predictor)

**The formula**
T2 = T1 × (D2 / D1)k, where T1 is the time achieved over distance D1 and T2 the estimated time over D2. The exponent k is 1.06 by default; the tool accepts 1.04 to 1.10 depending on the runner (higher for runners with less endurance).

**Sources and dates:** Peter Riegel, "[Athletic Records and Human Endurance](https://www.jstor.org/stable/27850427)", American Scientist, vol. 69, no. 3, May-June 1981, pp. 285-290. The 1.06 exponent comes from a fit on world records from 100 m to 100 miles; the article itself could not be read directly, so the value rests on secondary sources. An independent fit on race data gives about 1.05. The 1.04 to 1.10 range in the tool is the tool's own choice, not taken from the publication (checked on 14/10/2026)

### [Running Pace Calculator: min/km, km/h and Split Times](https://kristools.com/calculator/running-pace-calculator)

**Formulas**
Pace (s/km) = total time (s) ÷ distance (km). Speed (km/h) = 3,600 ÷ pace (s/km). To switch to miles, multiply the pace by 1.609344 (min/mile) or divide the speed by 1.609344 (mph).

**Sources and dates:** the IAAF road race rules (now World Athletics, 2009 edition checked) set the marathon at 42.195 km; the half marathon is half of it, 21.0975 km. An official race requires a measured, certified course, with a 0.1% safety margin for bicycle measurement, so a course can run slightly longer than these values. The mile is exactly 1.609344 km (international definition) (checked on 14/10/2026)

### [Cosmetic Ingredients by Barcode: INCI List Lookup](https://kristools.com/calculator/cosmetic-ingredients-by-barcode)

**Sources and dates:** [Open Beauty Facts data](https://world.openbeautyfacts.org/data) under the ODbL licence, queried live; [Regulation (EC) No 1223/2009 on cosmetic products](https://eur-lex.europa.eu/eli/reg/2009/1223/oj), Article 19 (ingredients list, period after opening) (checked on 14/10/2026)

### [Nutri-Score Barcode Lookup: Grade, NOVA, Additives](https://kristools.com/calculator/nutri-score-barcode-lookup)

**Sources and dates:** [Open Food Facts data](https://world.openfoodfacts.org/data) under the ODbL licence, queried live; [Santé publique France Nutri-Score page](https://www.santepubliquefrance.fr/nutrition-et-activite-physique/nutri-score) (logo introduced in 2017, revised algorithm applied since March 2025); [Regulation (EU) No 1169/2011](https://eur-lex.europa.eu/eli/reg/2011/1169/oj) for the 14 allergens that must be declared (checked on 14/10/2026)

### [Drug side effects lookup: FDA adverse event reports (FAERS)](https://kristools.com/calculator/drug-side-effects-lookup)

**Sources and dates:** [openFDA, Drug Adverse Event API (FAERS)](https://open.fda.gov/apis/drug/event/); [openFDA, CC0 1.0 licence](https://open.fda.gov/license/) (checked 15/10/2026)

### [Hearing test: pure tones by ear and an indicative audiogram](https://kristools.com/calculator/hearing-test)

**Method**
The tool follows the ascending method of the ASHA guidelines (2005), simplified: a 1.5 s tone after an unpredictable delay; +5 dB after no response, −10 dB after a response; the threshold is the lowest level heard twice on the way up. Frequency order: 1,000, 2,000, 4,000 and 8,000 Hz, then 500 and 250 Hz, right ear then left.

**Sources and dates:** [ASHA, Guidelines for Manual Pure-Tone Threshold Audiometry (2005)](https://www.asha.org/policy/gl2005-00014/); [WHO, deafness and hearing loss fact sheet (3 March 2026)](https://www.who.int/news-room/fact-sheets/detail/deafness-and-hearing-loss) (checked 29/10/2026).

### [Binaural beats generator: carrier, beat and EEG bands](https://kristools.com/calculator/binaural-beats)

**How it works**
The tool creates two sine oscillators and sends each to one channel only: the carrier on the left, the carrier plus the beat on the right. No beat exists in the signal; the auditory system perceives the difference. Through loudspeakers the two tones mix in the air and produce an ordinary acoustic beat.

**Sources and dates:** [Garcia-Argibay et al., Psychological Research, 2019](https://doi.org/10.1007/s00426-018-1066-8); [Ingendoh et al., PLOS ONE, 2023](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0286023); [WHO, safe listening, 2026](https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening) (checked 29/10/2026)

### [Creatine dosage calculator: loading, maintenance, daily plan](https://kristools.com/calculator/creatine-dosage-calculator)

**How it is calculated**
Loading dose = 0.3 g × body weight in kg, split into 4 doses: the ISSN describes 5 g four times daily, which is about 0.3 g/kg. Maintenance is then a fixed 3 to 5 g per day that does not depend on weight; the ISSN notes that larger athletes in intense training may need 5 to 10 g per day. Scoops are the dose divided by the scoop size printed on your product label.

**Sources and dates:** [Kreider RB et al., International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine, J Int Soc Sports Nutr, 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5469049/) (checked 29/10/2026)

### [Eye test: indicative visual acuity check and Amsler grid](https://kristools.com/calculator/eye-test)

**Method**

- Calibration: an ID-1 card measures 85.60 × 53.98 mm. Matching the frame to its height gives the number of pixels per millimetre.
- Size: each line follows the logMAR scale of the standard, from 0.1 to 2.0 decimal (20/200 to 20/10); decimal acuity equals 10 to the power of (−logMAR).
- Criterion: 5 optotypes per line, passed with at least 3 correct answers (ISO 8596:1994). The test starts at 0.2 (20/100) and goes down to the first failed line; if 0.2 fails, it moves to larger lines until one is passed.

**Sources and dates:** [ISO 8596:2017, optotypes and acuity grades](https://www.iso.org/standard/69042.html); [ISO 8596:1994, pass criterion and test distance](https://www.iso.org/standard/15898.html); [ISO/IEC 7810, ID-1 format](https://www.iso.org/standard/31432.html); [American Academy of Ophthalmology, Amsler grid](https://www.aao.org/eye-health/tips-prevention/facts-about-amsler-grid-daily-vision-test); [Keane PA et al., Clin Ophthalmol, 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4337735/) (checked 29/10/2026)

### [FTP calculator: 20-minute test, ramp test and Coggan zones](https://kristools.com/calculator/ftp-calculator)

**Formulas**

- 20-minute test: FTP = 0.95 × average power over the 20 minutes.
- Ramp test: FTP = 0.75 × best 1-minute power (TrainerRoad); another platform may use a different factor, which you can edit in the tool.
- Power-to-weight: W/kg = FTP ÷ body weight.

**Sources and dates:** [Andrew Coggan, Power Training Levels, TrainingPeaks](https://www.trainingpeaks.com/learn/articles/power-training-levels/); [TrainingPeaks, How to Calculate Threshold Values](https://help.trainingpeaks.com/hc/en-us/articles/204071934-How-to-Calculate-Threshold-Values-for-Power-Heart-Rate-or-Pace); [TrainerRoad, Ramp Test FAQs](https://support.trainerroad.com/hc/en-us/articles/360006903031-Ramp-Test-FAQs) (checked 29/10/2026)

### [VO2 max calculator: Cooper, Rockport, 1.5 mile, heart rate](https://kristools.com/calculator/vo2-max-calculator)

**Sources and dates:** Cooper KH, JAMA 1968, equation as applied in [Int J Exerc Sci, 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13405666/); [Kline GM et al., Med Sci Sports Exerc, 1987](https://pubmed.ncbi.nlm.nih.gov/3600239/); [Larsen GE, George JD et al., Res Q Exerc Sport, 2002](https://pubmed.ncbi.nlm.nih.gov/11926486/); [Uth N et al., Eur J Appl Physiol, 2004](https://doi.org/10.1007/s00421-003-0988-y); [Kaminsky LA et al., FRIEND registry, Mayo Clin Proc, 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4919021/) (checked 29/10/2026)

### [White noise, pink and brown noise with a sleep timer](https://kristools.com/calculator/white-noise)

**What the tool generates**
The noise is computed in your browser: 8 seconds of random samples per channel, looped with a half-second crossfade so the restart never clicks. **White** noise has equal energy at all frequencies. **Pink** noise loses 3 dB per octave (Paul Kellet's filter) and **brown** noise 6 dB per octave (integrated white noise). An adjustable low-pass filter softens the highs further.

**Sources and dates:** [Hugh et al., Pediatrics, 2014](https://doi.org/10.1542/peds.2013-3617); [CHOP, White noise not right noise, 2014](https://www.chop.edu/news/white-noise-not-right-noise); [WebKit bug 237322](https://bugs.webkit.org/show_bug.cgi?id=237322) (checked 29/10/2026)

### [Baby sleep schedule: hours by age, naps and daily plan](https://kristools.com/calculator/baby-sleep-schedule)

**Sources and dates:** [AASM, pediatric sleep recommendations (June 13, 2016)](https://aasm.org/recharge-with-sleep-pediatric-sleep-recommendations-promoting-optimal-health/); [AAP, HealthyChildren.org: sleep hours by age](https://www.healthychildren.org/English/healthy-living/sleep/Pages/healthy-sleep-habits-how-many-hours-does-your-child-need.aspx); [AAP, HealthyChildren.org: safe sleep](https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/a-parents-guide-to-safe-sleep.aspx); [National Sleep Foundation: sleep needs](https://www.thensf.org/how-many-hours-of-sleep-do-you-really-need/) (checked October 29, 2026).

## Energy and home (19 tools)

### [Personal Carbon Footprint Calculator: Yearly CO₂e](https://kristools.com/calculator/carbon-footprint-calculator)

**Sources and dates:** ADEME reference factors published on Impact CO2, [combustion car](https://impactco2.fr/outils/transport/voiturethermique) and [electric car](https://impactco2.fr/outils/transport/voitureelectrique) (2025 car footprint model); Insee Première No. 2077, [Greenhouse gas emissions and carbon footprint of France in 2024](https://www.insee.fr/fr/statistiques/fichier/version-html/8654458/ip2077.pdf) (October 2025, Insee and SDES) (checked 15/10/2026)

### [EV Charging Calculator: Charging Time and Cost](https://kristools.com/calculator/ev-charging-calculator)

**The formulas**

- Energy (kWh) = capacity × (target − start) ÷ 100.
- Time (min) = energy ÷ power × 60 × 1.08, rounded to the minute; the 8% stands for the slowdown at the end of the charge.
- Cost of one charge = energy × price per kWh; cost per 100 km = consumption × price per kWh; petrol = L/100 km × price per litre.

**Sources and dates:** French regulated Base rate 3-6 kVA on 01/08/2026: 13.61 c€/kWh excl. tax ([CRE decision 2026-147, annex B](https://www.cre.fr/fileadmin/Documents/Deliberations/2026/260715_2026-147_TRVE_Annexe_B.pdf)) + excise €30.85/MWh ([BOFiP, BOI-RES-EAT-000240](https://bofip.impots.gouv.fr/bofip/14903-PGP.html)) + 20% VAT = €0.2003/kWh; petrol price (€1.85/L, a starting value) to check on [prix-carburants.gouv.fr](https://www.prix-carburants.gouv.fr/) (checked 14/10/2026)

### [Food Waste Calculator: Money, Water and CO₂ Lost](https://kristools.com/calculator/food-waste-calculator)

**How it is calculated**

- Yearly mass: baguettes × 0.25 kg × 52, fruit and vegetables (kg) × 52, meat and dairy (kg) × 52, meals × 0.35 kg × 52.
- Cost: bread €4.50/kg, fruit and vegetables €3.80/kg, meat and dairy €16/kg, cooked meals €8/kg.
- Household factor: 1 + 0.5 × (people − 1), applied to mass and cost.
- Virtual water = mass × 1,800 L; CO₂ = mass × 2.5 kg.

**Sources and dates:** prices per kilo, 1,800 L of water and 2.5 kg of CO₂ per kilo are indicative values built into the tool, not verified; the 30 kg per person per year figure comes from ADEME's 2016 study on food loss and waste, quoted by French public services, not consulted online (checked 14/10/2026).

### [Inflation Reduction Act (IRA) Energy Tax Credit Estimator](https://kristools.com/calculator/energy-tax-credit-estimator)

**What the tool calculates**

- **25D**: (solar + battery + geothermal) × 0% since January 1, 2026 (30% with no cap from 2023 to 2025).
- **25C, heat pumps**: (heat pump + heat pump water heater) × 0% since January 1, 2026 (30%, capped at $2,000, from 2023 to 2025).
- **25C, other improvements**: insulation, windows, doors and electrical panel × 0% since January 1, 2026; the former caps ($1,200, $600, $500 and $600, sum limited to $1,200) stay in the calculation but have no effect at a zero rate.
- Net cost = total cost − credits; payback = net cost ÷ (monthly savings × 12).

**Sources and dates:** [IRS, Residential Clean Energy Credit (25D)](https://www.irs.gov/credits-deductions/residential-clean-energy-credit), page updated 07/04/2026; [IRS, Energy Efficient Home Improvement Credit (25C)](https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit), page updated 04/28/2026; the tool counts both credits at zero for property placed in service since 01/01/2026 (checked 10/15/2026).

### [EU Energy Unit Converter & Electricity / Gas Bill Estimator](https://kristools.com/calculator/eu-energy-unit-converter)

**Sources and dates:** [CRE decision 2026-147, annex B](https://www.cre.fr/fileadmin/Documents/Deliberations/2026/260715_2026-147_TRVE_Annexe_B.pdf) (rates on 01/08/2026); electricity excise €30.85/MWh from 01/02/2026 ([BOFiP, BOI-RES-EAT-000240](https://bofip.impots.gouv.fr/bofip/14903-PGP.html)) (checked 14/10/2026)

### [Solar Battery Payback Calculator (France): Storage ROI](https://kristools.com/calculator/solar-battery-payback-calculator)

**Sources and dates:** default grid price = French Tarif Bleu, Base option 3-6 kVA on 01/08/2026, 13.61 c€/kWh excl. tax ([CRE deliberation 2026-147 of 15/07/2026, annex B](https://www.cre.fr/fileadmin/Documents/Deliberations/2026/260715_2026-147_TRVE_Annexe_B.pdf)) plus the €30.85/MWh excise duty in force since 01/02/2026 ([BOFiP, BOI-RES-EAT-000240](https://bofip.impots.gouv.fr/bofip/14903-PGP.html)) and 20% VAT, i.e. €0.2003/kWh incl. tax; surplus bought at 1.1 c€/kWh excl. VAT, indexed by 2% a year, for grid connection requests filed since 05/06/2026 ([French order of 1 June 2026 amending the S21 tariff order, art. 8](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054190669)). German figures: [Bundesnetzagentur, EEG rates](https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/EEG_Foerderung/start.html) and [BDEW-Strompreisanalyse, August 2026](https://www.bdew.de/media/documents/BDEW_Strompreisanalyse_082026.pdf), checked on 22/10/2026. French figures checked on 14/10/2026.

### [Personal Water Footprint Calculator: Tap and Virtual Water](https://kristools.com/calculator/water-footprint-calculator)

**The three items calculated (litres per day)**

- **Household water**: shower 12 L/min (7 L/min with a low-flow head), bath 150 L, toilet flush 7 L, washing machine 50 L per cycle, garden watering 15 L/min, plus a fixed 20 L for cooking and hygiene.
- **Food**: flat amount by diet (4,500 L meat-heavy, 3,400 L average, 2,500 L flexitarian, 1,800 L vegetarian, 1,400 L vegan), plus 140 L per coffee and 30 L per tea.
- **Goods**: 8,000 L per pair of jeans, 2,500 L per T-shirt, 12,000 L per smartphone, spread over the year or over how long you keep the phone.The total is compared with a Western average of 4,200 L a day.

**Sources and dates:** amounts per diet, per cup and per item, and the 4,200 L daily average, are indicative values of the tool, commonly attributed to Water Footprint Network research but not verified; household flow rates are indicative values (checked 14/10/2026).

### [Solar Panel Payback Calculator for France: Self-Consumption](https://kristools.com/calculator/solar-panel-payback-calculator)

**Method**

- Annual output = kWp × solar yield (950 kWh/kWp in the north of France, 1,150 in the centre-west, 1,400 in the south).
- Net investment = cost incl. VAT − grant; the "Official grant" option applies €300/kWp up to 3 kWp, €230/kWp up to 9 kWp and €200/kWp above.
- Each year: saving = self-consumed kWh × grid price (raised by your inflation rate); export income = surplus × feed-in tariff (flat). Output declines by 0.5% a year, never below 80%.
- Payback is interpolated within the year when cumulative gains exceed the net investment; avoided CO₂ is estimated at 0.08 kg per kWh produced.

**Sources and dates:** [French order of 1 June 2026 amending the S21 tariff order (Official Journal, 04/06/2026)](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054190669) and [photovoltaique.info, summary of the changes (17/06/2026)](https://www.photovoltaique.info/fr/actualites/detail/arrete-s21-detail-des-modifications-et-nouveau-tarif-unique/): single tariff and end of grants for requests from 05/06/2026; default grid price = Tarif Bleu Base 3-6 kVA on 01/08/2026, 13.61 c€/kWh excl. tax ([CRE deliberation 2026-147, annex B](https://www.cre.fr/fileadmin/Documents/Deliberations/2026/260715_2026-147_TRVE_Annexe_B.pdf)) + €30.85/MWh excise ([BOFiP](https://bofip.impots.gouv.fr/bofip/14903-PGP.html)) + 20% VAT = €0.2003/kWh. The 0.08 kg CO₂/kWh factor is an indicative, unverified value. Checked on 14/10/2026.

### [Solar Savings Calculator (USA): Panel ROI and Payback](https://kristools.com/calculator/solar-savings-calculator)

**The tool's formulas**

- Gross cost = kW × 1,000 × installed price per watt.
- Federal 25D credit = 0 since January 1, 2026 (previously 30% of gross cost); net cost = gross cost.
- Output = kW × the state's peak sun hours × 365 × 0.80 (losses).
- Annual savings = kWh produced, up to the kWh bought from the grid (monthly bill × 12 ÷ rate), × the state's average rate; each year output loses 0.5% and the rate rises by your inflation input. Payback is interpolated within the year when cumulative savings exceed net cost.
- Avoided CO₂ = 0.7 kg per kWh produced.

**Sources and dates:** [IRS, Residential Clean Energy Credit](https://www.irs.gov/credits-deductions/residential-clean-energy-credit): 30% credit, not available for property placed in service after 12/31/2025 (P.L. 119-21 of 07/04/2025); [EPA, Greenhouse Gas Equivalencies (updated 08/04/2026)](https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-calculations-and-references): 0.672 kg CO₂ avoided per kWh (eGRID 2022), close to the tool's 0.7 kg. State rates and sun hours: indicative, unverified values. Checked on 10/14/2026.

### [Air Conditioner Size Calculator: BTU and Tons by Room](https://kristools.com/calculator/air-conditioner-size-calculator)

**Sources and dates:** ENERGY STAR room air conditioner sizing chart (EPA, based on an 8 ft ceiling), cited without a link because the page could not be displayed; −10% / +10%, +600 BTU per person and +4,000 BTU for a kitchen: [Natural Resources Canada, guide to room air conditioners](https://natural-resources.canada.ca/stories/spotlight-energy-efficiency/guide-room-air-conditioners) (page modified 10/06/2025); 1 W = 3.412 BTU/h (checked 14/10/2026)

### [Heat Pump Savings Calculator: Boiler Replacement ROI](https://kristools.com/calculator/heat-pump-savings-calculator)

**The formula**

- Heating energy (kWh) = current bill ÷ price per kWh of the current fuel. Prices used by the tool: gas €0.158/kWh, heating oil €0.142/kWh, pellets €0.085/kWh, electric heaters at the electricity price you enter.
- Heat pump use = energy ÷ SCOP; heat pump cost = use × electricity price + yearly servicing.
- Savings = current bill − heat pump cost; payback = (installation cost − grants) ÷ yearly savings.
- CO₂: 0.227 kg/kWh for gas, 0.300 for oil, 0.085 for electric heaters, 0.030 for pellets and 0.075 for the heat pump's electricity.

**Sources:** [Fraunhofer ISE, news of 01/03/2024 (in German)](https://www.ise.fraunhofer.de/de/presse-und-medien/news/2024/waermepumpenfeldstest-zwischenergebnisse-bestaetigen-effizienten-betrieb-auch-im-altbau.html); [Regulation (EU) No 813/2013, Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32013R0813); VDI 4650 Part 1, 2024-02 edition (in German); read on 09/11/2026.

**Sources and dates:** electricity €0.2003/kWh incl. tax, French regulated Base tariff 6 kVA in force on 01/08/2026 ([CRE decision no. 2026-147, annex B](https://www.cre.fr/fileadmin/Documents/Deliberations/2026/260715_2026-147_TRVE_Annexe_B.pdf), plus excise duty and 20% VAT); gas €0.158/kWh, [CRE benchmark price for heating customers](https://www.cre.fr/consommateurs/prix-reperes-et-references/prix-repere-de-vente-de-gaz-naturel-a-destination-des-clients-residentiels.html), GRDF area, on 01/11/2026; French [MaPrimeRénov' per-measure grant](https://www.service-public.gouv.fr/particuliers/vosdroits/F35083) for an air-to-water heat pump: €5,000, €4,000 or €3,000 depending on income (spending capped at €12,000), nothing for higher incomes, page checked on 01/09/2026; oil and pellet prices and CO₂ factors are indicative values, not verified (checked 14/10/2026).

### [EV vs Gas Calculator: TCO and Cost per 100 km](https://kristools.com/calculator/ev-vs-gas-calculator)

**The formula**
TCO = (purchase price − incentive, or + registration and CO₂ penalty for the combustion car) − residual value + (energy + maintenance + insurance) × years. Residual value is the gross purchase price × 0.86 per year of ownership for the electric car (47% after 5 years) and × 0.85 for the combustion car (44%). The average kWh price blends off-peak home charging and fast chargers according to the share chosen.

**Sources and dates:** French regulated off-peak rate ≤ 6 kVA on 01/08/2026: 10.18 c€/kWh excl. tax ([CRE decision 2026-147, annex B](https://www.cre.fr/fileadmin/Documents/Deliberations/2026/260715_2026-147_TRVE_Annexe_B.pdf)) + excise €30.85/MWh from 01/02/2026 ([BOFiP, BOI-RES-EAT-000240](https://bofip.impots.gouv.fr/bofip/14903-PGP.html)) + 20% VAT = €0.1592/kWh; [Service-public, electric passenger vehicle boost](https://www.service-public.gouv.fr/particuliers/vosdroits/F39188) (page checked 09/10/2026) (checked 14/10/2026)

### [Appliance Electricity Cost Calculator: kWh and CO2 per Year](https://kristools.com/calculator/appliance-electricity-cost-calculator)

**Method**
The tool adds up a list of appliances, each with its power, hours of use per day and days of use per year (13 presets plus your own items). It derives kWh, annual, monthly and daily cost, and emissions: kWh × carbon intensity (55 g CO₂/kWh by default for France).

**Sources and dates:** French Tarif Bleu prices incl. tax on 01/08/2026, Base option 3-6 kVA and off-peak option, published by EDF following [CRE deliberation 2026-147](https://www.cre.fr/fileadmin/Documents/Deliberations/2026/260715_2026-147_TRVE_Annexe_B.pdf). Checked on 22/10/2026. U.S. average residential price: 18.16¢/kWh in August 2026, from [EIA Electric Power Monthly, Table 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a) (released 23/10/2026, checked on 09/11/2026); to reproduce it, enter 0.1816 as the price per kWh.

### [Download Time Calculator and Home Bandwidth Sizer](https://kristools.com/calculator/download-time-calculator)

**Sources and dates:** [Netflix](https://help.netflix.com/en/node/306): 5 Mbps for 1080p, 15 Mbps for 4K; [YouTube](https://support.google.com/youtube/answer/78358): 5 Mbps for 1080p, 20 Mbps for 4K; [Zoom](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060748): 3.0 Mbps down and 3.8 up for 1080p video; [NVIDIA GeForce NOW](https://www.nvidia.com/en-us/geforce-now/system-reqs/): 25 Mbps for 1080p at 60 fps, 45 Mbps for 4K at 120 fps. Pages consulted on 14/10/2026. (checked 14/10/2026)

### [Room Lighting Calculator: Lumens, Lux & Kelvin](https://kristools.com/calculator/room-lighting-calculator)

**The calculation**

- Target illuminance by room: hallway 100 lux, bedroom 150, living room 200, kitchen 350, bathroom 400, home office 500.
- Total light output (lm) = area (m²) × lux × wall factor (light 1, medium 1.15, dark 1.35) × height factor (1 up to 2.5 m, then +20% per metre above).
- Power (W) = output ÷ luminous efficacy: LED 90 lm/W, compact fluorescent 55, halogen 15. The incandescent equivalent uses 12 lm/W.
- Suggested colour temperature: 2,400-2,700 K in bedrooms, 2,700-3,000 K in living rooms, 3,500-4,000 K in kitchens and bathrooms, 4,000-5,000 K in offices.

**Sources and dates:** in France, the [Labour Code, art. R4223-4](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018532265/) (in force since 01/05/2008) sets much lower minimums: 40 lux for circulation areas, 120 lux for workrooms, 200 lux for windowless rooms in permanent use. EN 12464-1:2021 cited without a link (paid standard, not consulted online) (checked 14/10/2026).

### [TV Size & Optimal Viewing Distance Calculator](https://kristools.com/calculator/optimal-viewing-distance-calculator)

**Two ways to calculate**

- **I know my distance**: cinema diagonal = distance ÷ 0.0315; standard diagonal = distance ÷ 0.042 (in inches, rounded). The range shown runs from 90% of the standard diagonal to 110% of the cinema diagonal.

- **I know my TV** (24 to 120 inches): cinema distance = diagonal × 0.0315 m; standard distance = diagonal × 0.042 m.

- 16:9 dimensions: width = diagonal in cm × 0.8715, height = diagonal in cm × 0.4903. The width is used as the minimum width of the TV stand.

**Sources and dates:** [THX, "What size TV should I buy for my living room?"](https://www.thx.com/questions/what-size-tv-should-i-buy-for-my-living-room/) (distance × 0.835, article dated 28/05/2020); [SMPTE EG 18-1994, Design of Effective Cine Theaters](https://pub.smpte.org/doc/eg18/19940325-pub/eg0018-1994_withdrawn2003.pdf) (about 30° of the horizontal field; withdrawn 26/03/2003) (checked 14/10/2026)

### [Battery Charge Time & Power Bank Capacity Calculator](https://kristools.com/calculator/battery-charge-time)

**Formulas**

- Battery energy (Wh) = mAh × 3.8 ÷ 1,000.

- Usable power = charger power × 0.88. Over USB-A it is capped at 10 W before this efficiency; wireless (Qi) gives 70% of the charger power, capped at 15 W.

- Time = energy from 0 to 80% ÷ usable power + energy above 80% ÷ (usable power × 0.45).

- Recharges = power bank capacity × efficiency (65, 75 or 85%) ÷ device capacity.

**Sources and dates:** [IATA, Guidance Document for Passengers Travelling with Lithium Batteries](https://www.iata.org/contentassets/6fea26dd84d24b26a7a1fd5788561d6e/passengers_travelling_with_lithium_batteries.pdf) (revised 31/03/2026); [EASA, Safety Information Bulletin 2025-03](https://ad.easa.europa.eu/blob/EASA_SIB_2025_03.pdf/SIB_2025-03_1) (power banks banned from checked baggage, issued 27/05/2025) (checked 14/10/2026)

### [EV charging stations France: power and plug types near you](https://kristools.com/calculator/ev-charging-stations-france)

**Sources and dates:** [National IRVE register (data.gouv.fr)](https://www.data.gouv.fr/fr/datasets/fichier-consolide-des-bornes-de-recharge-pour-vehicules-electriques/), consolidated by Etalab and served by [ODRÉ, bornes-irve dataset](https://odre.opendatasoft.com/explore/dataset/bornes-irve/), Etalab Open Licence 2.0; publication required by French [decree no. 2017-26 of 12 January 2017](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000033860620) (checked on 14/10/2026).

### [Tap water quality in France by town: nitrates, hardness](https://kristools.com/calculator/tap-water-quality-in-france)

**Sources and dates:** [French order of 11 January 2007 on water quality limits and references, version in force since 01/01/2023](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000465574); [Hub'Eau, drinking water quality API](https://hubeau.eaufrance.fr/page/api-qualite-eau-potable), Etalab Open Licence, updated monthly (checked on 14/10/2026)

## Cars and vehicles (3 tools)

### [EU Car Import Tax & CO2 / Weight Malus Calculator](https://kristools.com/calculator/eu-car-import-tax)

**How the tool calculates for France**

- CO2 malus: from 118 g/km, €250 per gram above 118 plus €400 per gram above 138, capped at €60,000.
- Weight malus: €15 per kg above 1,600 kg.
- Age reduction: 1% per month since first registration, up to 95%. A fully electric car is exempt from both.
- Registration certificate: €13.76 plus €45 per fiscal horsepower, the horsepower being estimated from the price (price / 8,000, at least 4).
- From outside the EU: 10% duty on the price, then the destination country's VAT on price + duty (20% in France, 19% in Germany, 21% in Spain, 22% in Italy). New car bought in the EU (6 months old at most): the same VAT on the price.

**Sources and dates:** [Service-public, CO2 malus (CIBS, Articles L421-58 to L421-70)](https://www.service-public.gouv.fr/particuliers/vosdroits/F35947), 2026 scale, page checked 21/02/2026; [Service-public, weight tax (CIBS, Articles L421-71 to L421-81)](https://www.service-public.gouv.fr/particuliers/vosdroits/F35950), page checked 01/03/2026; [Service-public, buying a vehicle in the EU](https://www.service-public.gouv.fr/particuliers/vosdroits/F2991), page checked 03/07/2024 (VAT on new vehicles, certificate of conformity, tax clearance); 10% Common Customs Tariff duty on cars, indicative value not checked online (customs website under maintenance) (checked 14/10/2026).

### [Tire Size Calculator: Equivalence and Speedometer Error](https://kristools.com/calculator/tire-size-calculator)

**Formulas**

- Sidewall height = width × aspect ratio / 100 (205 × 0.55 = 112.8 mm).
- Diameter = rim in inches × 25.4 + 2 × sidewall.
- Circumference = π × diameter; revolutions per km = 1,000,000 / circumference.
- Actual speed = speedometer speed × new circumference / original circumference, assuming the speedometer is exact with the original tyres.
- Ground clearance change = diameter difference / 2.

**Sources and dates:** [Manual de Procedimiento de Inspección de las Estaciones ITV, version 7.9](https://industria.gob.es/_layouts/15/HttpHandlerParticipacionPublicaAnexos.ashx?k=79572) (Spanish Ministry of Industry, in force 01/01/2026, section I, point 8.3); [§ 19 StVZO](https://www.gesetze-im-internet.de/stvzo_2012/__19.html) (Germany); [Directive 2014/45/EU](https://eur-lex.europa.eu/eli/dir/2014/45/oj), Annex I, point 5.2.3; UN Regulation No. 39 (speedometer equipment), cited in text; tyre size designation per ETRTO / ISO standards. (checked 22/10/2026)

### [Towing Licence Calculator: Category B, B96 or BE?](https://kristools.com/calculator/towing-licence-calculator)

**The rule (France)**

- **B licence**: trailer of 750 kg gross weight or less, or combined gross weights of 3,500 kg or less.
- **B96 code**: trailer over 750 kg and combined gross weights between 3,500 and 4,250 kg, after 7 hours of training with no test.
- **BE licence**: combined gross weights above 4,250 kg, with a trailer of 3,500 kg at most.

**Sources and dates:** [Directive 2006/126/EC](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=celex%3A32006L0126), article 4; [French Highway Code, article R221-4](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032468236), version in force since 29 April 2016; [order of 17 January 2013](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000026952029) on B96 training (7 hours); service-public.fr pages on [trailers with a B licence](https://www.service-public.gouv.fr/particuliers/vosdroits/F2824) (checked 26 May 2025) and on [the BE licence](https://www.service-public.gouv.fr/particuliers/vosdroits/F2845) (checked 10 August 2026); Directive (EU) 2025/2205 of 22 October 2025, published in the OJEU on 5 November 2025, no French transposition found (checked on 14/10/2026).

## Farming and gardening (15 tools)

### [NPK Fertilizer Calculator: Crop Nutrient Balance and Plan](https://kristools.com/calculator/npk-fertilizer-calculator)

**How it is calculated**

- Default nitrogen: total requirement = b × yield, with the b values of the Île-de-France regional reference (France, 2024): soft wheat 8 t × 30 = 240 kg N/ha (3 kg N per 100 kg), grain maize 10 t × 22 = 220, oilseed rape 3.5 t × 70 = 245, sunflower 3 t × 45 = 135, and a flat 220 for sugar beet (90 t). Potato 45 t: 180, an indicative value of the tool (the same reference gives 60 to 275 kg N/ha depending on planting and haulm-killing dates). Cut grassland 8 t DM: 160, an indicative value of the tool.
- Default P₂O₅ and K₂O: nutrients removed by the harvest at the preset yield, from the COMIFER contents (kg/ha): wheat 52/40 for grain only (straw removed from the field adds 1.7 kg P₂O₅ and 12.3 kg K₂O per tonne), maize 60/55, oilseed rape 44/30, potato 43/176, sugar beet 45/162, sunflower 36/32, grassland 46/212 ("temporary grassland, hay" line). The soil P and K supply is 0 by default: in the COMIFER method, the soil test, the crop's demand and recent applications decide whether to skip, apply a maintenance rate or build up relative to removal. All these fields can be edited.
- Organic input per tonne or m³: cattle manure, 2 kg available N (an indicative value of the tool, for total nitrogen of 5.8 kg/t in strawy manure and 5.3 in well-rotted manure); pig slurry, 3.5 kg total N per m³ × 0.65 = 2.3 kg available (0.65 is the fertiliser-equivalence coefficient over the whole cycle for mixed pig slurry spread in late summer before oilseed rape; over the balance period alone it falls to 0.05); poultry manure, 15 kg available (an indicative value of the tool, for 24 to 40 kg total N per tonne of dry droppings and 25 with litter). Manure P₂O₅ and K₂O (cattle 2.5/6, slurry 2/2.5, poultry 18/14) are indicative values of the tool.
- Balance = max(0, requirement − soil − organic input) for each nutrient.
- Rate = balance ÷ content. The chosen fertiliser is dosed on its most limiting nutrient; the tool then tops up each remaining nutrient with a straight fertiliser: 33.5% ammonium nitrate, 46% urea or N30 solution for nitrogen (your choice, ammonium nitrate by default), 45% triple superphosphate for P₂O₅ and 60% muriate of potash for K₂O. The programme table gives, for each product, the rate per hectare, the tonnage for the field and the cost; the total budget is the sum of the rows.
- Other fertiliser: choose "Other fertiliser", then enter its N, P₂O₅ and K₂O contents (0 to 100%) and its price per tonne. It goes through the same calculation, limiting nutrient first and then top-ups; without a price, its row is left out of the budget.
- Export: the CSV button downloads the programme table (product, kg/ha, tonnes, cost per hectare and for the field), with the area and the N, P₂O₅ and K₂O balances.
- Suggested split: 1 dressing up to 70 kg N, 2 up to 150 kg, 3 above, at the crop's key growth stages.
- Fertiliser prices: indicative French prices in euros, set by the tool, to be replaced by your own, including those of the top-up fertilisers.

**Sources and dates:** in French nitrate vulnerable zones, nitrogen from spread livestock manure is capped at 170 kg per hectare of farmland ([order of 19 December 2011, national nitrates action programme](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000025001662), version in force since 10/02/2023, checked 14/10/2026); b values, flat rates, balance equation and total manure nitrogen: [DRIAAF Île-de-France order no. IDF-2024-12-02-00014, GREN regional reference](https://driaaf.ile-de-france.agriculture.gouv.fr/IMG/pdf/arrete_gren_en_vigueur_et_cliquable.pdf), December 2024; P₂O₅ and K₂O removal: [COMIFER, P, K and Mg contents of harvested plant parts](https://comifer.asso.fr/wp-content/uploads/COMIFER_Grille-Fertilisation-teneurs-P-K-Mg_2009.pdf), 2007; slurry coefficient: [COMIFER, Calcul de la fertilisation azotée](https://comifer.asso.fr/wp-content/uploads/2015/03/BROCHURE_AZOTE_20130705web.pdf), 2013; prices: the Insee index of fertiliser and soil improver prices stood at 180.6 in August 2026 (2020 = 100), up 15% over one year ([Insee, Informations rapides no. 244](https://www.insee.fr/fr/statistiques/9058198), 30/09/2026) (checked 28/10/2026).

### [Sprayer Calibration Calculator: ISO Nozzle Flow Rate](https://kristools.com/calculator/sprayer-calibration-calculator)

**The formulas**

- Flow per nozzle: q = V × v × s ÷ 600 (V in L/ha, v in km/h, s in m).
- Number of nozzles = boom width ÷ spacing; boom output = q × number of nozzles.
- Pressure for a given nozzle: P = 3 × (q ÷ rated flow at 3 bar)². The tool tests ISO sizes from 01 (orange, 0.4 L/min at 3 bar) to 08 (white, 3.2 L/min) and keeps the one whose pressure, between 1.5 and 5 bar, is closest to 2.8 bar.
- Jug test: time for 1 litre = 60 ÷ q seconds.
- Area per tank = capacity ÷ volume per ha; work rate = width × speed ÷ 10 (ha/h).

**Sources and dates:** colour codes and rated flows at 3 bar: standard ISO 10625, not consulted online; 3-year validity of the inspection and first inspection of new equipment within 5 years: French [Rural and Maritime Fishing Code, art. D256-13](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044103566), version in force since 01/10/2021 (checked 14/10/2026).

### [Crop Water Requirement Calculator: ETc and Irrigation](https://kristools.com/calculator/crop-water-requirement-calculator)

**Calculation steps**

- ETc (mm/day) = ET0 × Kc. The tool's Kc, initial / mid-season / late: maize 0.40 / 1.20 / 0.60, wheat 0.35 / 1.15 / 0.30, soybean 0.40 / 1.15 / 0.50, sunflower 0.35 / 1.15 / 0.35, potato 0.50 / 1.15 / 0.75, tomato 0.60 / 1.15 / 0.80, grapevine 0.30 / 0.70 / 0.45, orchard 0.50 / 0.95 / 0.75.
- Available water (AWC) = rooting depth × soil AWC (sand 80 mm/m, sandy loam 120, deep loam 180, clay loam 190, heavy clay 160); readily available water (RAW) = 60% of AWC.
- Daily deficit = ETc − effective rain ÷ 7 (the rain entered is spread over a week).
- Net dose = RAW capped at 30 mm; interval = net dose ÷ deficit; gross dose = net dose ÷ efficiency; 1 mm = 10 m³/ha; pumping time = volume ÷ flow.

**Sources and dates:** [FAO, Irrigation and Drainage Paper 56 (1998), chapter 6, Table 12](https://www.fao.org/4/x0490e/x0490e0b.htm) (checked 14/10/2026)

### [Cattle Ration Calculator: Dry Matter, UFL Energy and PDI](https://kristools.com/calculator/cattle-ration-calculator)

**Calculated needs**
AnimalMaintenanceProduction allowanceIntake (kg DM/day)Dairy cow5.5 UFL, 380 g PDI0.44 UFL and 50 g PDI per kg of milk10 + 0.35 × milkSuckler cow6 UFL, 420 g PDI0.42 UFL and 45 g PDI per kg of milk11 + 0.2 × milkYoung bull4.8 UFL, 350 g PDI0.38 UFL and 35 g PDI per 100 g of daily gain5 + 0.012 × weightEwe, goat0.8 or 0.85 UFL, 60 or 65 g PDI0.40 UFL and 55 g PDI per litre0.02 × weight + 0.4 × milkDry matter is split according to the forage share you choose; concentrate is converted to fresh weight at 88% DM and priced per tonne over 30.5 days.

**Sources and dates:** maintenance, production and intake coefficients are indicative values of the tool expressed in the French INRAE UFL/PDI system, not verified; 88% DM for concentrate is an indicative value (checked 14/10/2026).

### [Silage Tonnage Calculator: Bunker Silos and Hay Bales](https://kristools.com/calculator/silage-tonnage-calculator)

**Calculating the face advance (Vorschub)**
Face advance (m per day) = dry matter taken from the silo each day ÷ (density in kg DM/m³ × face section), where the section is width × height × 0.95, as for the volume. Multiply by 7 for a week. Enter the dry matter that comes out of this silo, not the whole ration if the herd also eats from other silos. With the default values (800 kg DM a day, maize at 225 kg DM/m³, an 8 × 3.2 m face, i.e. 24.3 m²), the face moves 0.15 m a day and 1.02 m a week, about half the planning value. It is also length ÷ autonomy: 35 m in 239 days. To reach 2 m a week at a height of 3.2 m, the face should be no wider than 4.1 m: a 4 m wide clamp advances 2.05 m a week.

Planning value: the Lower Saxony Chamber of Agriculture sizes bunker silos for a face advance of about 2 m per week, and more in summer ([LWK Niedersachsen, "Fahrsiloanlagen planen und bauen", 1 December 2024](https://www.lwk-niedersachsen.de/lwk/news/33475_Fahrsiloanlagen_planen_und_bauen), read on 27/10/2026).

**Sources and dates:** packing densities (225, 190 and 150 kg DM/m³), the 0.95 shape factor and bale dimensions are indicative values of the tool, not verified (checked 14/10/2026).

### [Lime Requirement Calculator: Soil pH and Neutralizing Value](https://kristools.com/calculator/lime-requirement-calculator)

**Sources and dates:** buffer factors, target pH values, product NVs and prices, and per-pass limits are indicative values of the tool, not verified; NV is expressed in kilograms of CaO equivalent per 100 kg of product (checked 14/10/2026).

### [Orchard & Vineyard Planting Density & Trellising Calculator](https://kristools.com/calculator/vineyard-planting-density)

**How it is calculated**

- Area per plant = row spacing × in-row spacing (m²).
- Theoretical density = 10,000 ÷ area per plant; net density = density × (1 − headland share).
- Usable area = area × (1 − headlands); plants = usable area in m² ÷ area per plant.
- Row length = usable area ÷ row spacing; wire = length × number of wires.
- Line posts: one every 5 m of row.
- Plant cost = number × unit price, then divided by the plot's hectares.

**Sources and dates:** spacing ranges, headland share, plant price and post spacing are indicative values of the tool, not verified (checked 14/10/2026).

### [Manure Storage Calculator: Slurry Pit and Manure Pad Sizing](https://kristools.com/calculator/manure-storage-calculator)

**Sources and dates:** minimum storage periods (annex I) and the cap of 170 kg of livestock nitrogen per hectare of farmland: French [order of 19 December 2011 on the national nitrates action programme](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000025001662), version in force since 10/02/2023, implementing Directive 91/676/EEC; per-head manure volumes and NPK contents in the tool are indicative values, not verified (checked 14/10/2026).

### [Tractor Fuel Consumption (GNR) & Field Work Cost Calculator](https://kristools.com/calculator/tractor-fuel-consumption)

**How it is calculated**

- AdBlue = 5% of the diesel volume.
- Fuel per ha = L/ha × diesel price + AdBlue × its price.
- Time per ha = 1 ÷ work rate; hourly consumption = L/ha × ha/h.
- Labour per ha and machinery per ha = time per ha × hourly rate.
- Field totals multiply the per-hectare values by the area.Default benchmarks: ploughing 22 L/ha at 1.2 ha/h, subsoiler 14 L/ha, disc stubble cultivation 6.5 L/ha, combined power-harrow drilling 12.5 L/ha, precision drilling 5.5 L/ha, spraying 1.8 L/ha at 14 ha/h, fertiliser spreading 1.5 L/ha, mowing 6 L/ha, combine harvesting 18 L/ha at 2.2 ha/h.

**Sources and dates:** in France, off-road diesel for farming and forestry carries a reduced excise rate of €3.86/MWh, roughly €3.86 per hectolitre ([Code of taxes on goods and services, art. L312-60](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048842587), version in force since 01/01/2026); aid of 15 cents per litre delivered from May to August 2026 was created by [decree no. 2026-477 of 10 June 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054237615); the €1.15/L diesel price, consumption and work rates are indicative values of the tool, not verified (checked 14/10/2026).

### [Grass Seed Calculator: How Much Seed per m² for a Lawn](https://kristools.com/calculator/grass-seed-calculator)

**The formula**
Seed (kg) = area (m²) × rate (g/m²) ÷ 1,000. Number of bags = kg needed ÷ bag weight, rounded up for each size. Starter fertiliser (kg) = area × rate.

**Sources and dates:** DCM Activo technical sheet (new lawn 2 to 3 kg per 100 m², overseeding 1 to 2 kg per 100 m²); DLF Turfline overseeding technical sheet (25 to 30 g/m²); the SEMAE guide [Petit guide du tapis vert](https://www.semae.fr/uploads/semae-fr_publication_202305_D1763_PETIT-GUIDE-DU-TAPIS-VERT.pdf) (May 2023) gives no figure. Starter fertiliser at 30 g/m²: indicative value, not verified (checked on 14 October 2026).

### [Groundwater level in France: nearest monitoring well](https://kristools.com/calculator/groundwater-level-in-france)

**The method**
The tool takes the latest published reading, averages the 30 days before it, then computes the same average on the same dates for every past year in which the station measured. Each year counts as one value, whether it was measured once a month or every day. The rank is the number of lower past years divided by the number of years compared. At least 5 years are needed to show a rank.

**Sources and dates:** [Hub'Eau, Piezometry API](https://hubeau.eaufrance.fr/page/api-piezometrie), data from the ADES portal loaded daily, Etalab Open Licence (checked on 14/10/2026)

### [Live river level in France: water height and flow by station](https://kristools.com/calculator/river-level-in-france)

**Sources and dates:** [Hub'Eau, Hydrometry API (version 2)](https://hubeau.eaufrance.fr/page/api-hydrometrie), data from SCHAPI's PHyC platform, Etalab Open Licence, updated every 5 minutes (checked on 14/10/2026)

### [Companion planting chart: good and bad vegetable pairs](https://kristools.com/calculator/companion-planting-chart)

**Method**

- Every line of the source chart is kept as is; a relationship listed one way appears on both plants.
- Families are grouped as in the source: onion and garlic, cabbage family, beans (bush or pole when the line says so).
- Two pairs are backed: carrot and onion, from a published study; tomato and potato, which share the late blight pathogen.

**Sources and dates:** [UC Master Gardener Program (UC ANR), Companion Planting Chart](https://class.ucanr.edu/sites/default/files/2019-03/301140.docx); [Uvah and Coaker, Entomologia Experimentalis et Applicata, 1984](https://doi.org/10.1111/j.1570-7458.1984.tb03422.x); [Purdue Extension, Late Blight of Tomato and Potato (BP-80-W)](https://www.extension.purdue.edu/extmedia/BP/BP-80-W.pdf) (checked on 29/10/2026)

### [Compost C/N ratio calculator: mix, moisture and balance](https://kristools.com/calculator/compost-cn-ratio-calculator)

**Formula**
Each material counts in the mix by its dry mass, Q × (100 − M) ÷ 100, not by its fresh weight. The mix moisture is Σ Q × M ÷ Σ Q. To aim at a given C/N, the mass of the material to adjust follows from the others: Qx = Σ Qi × (100 − Mi) × (Ci − R × Ni) ÷ [(100 − Mx) × (R × Nx − Cx)].

**Sources and dates:** [Cornell Waste Management Institute, C/N Ratio](https://www.css.cornell.edu/cwmi/compost/calc/cn_ratio.html); [LSU AgCenter, Compost Feed Stock (pub. 3838-D, 2022)](https://www.lsuagcenter.com/articles/page1651156535475); [Compost Research & Education Foundation, The Composting Handbook, Appendix B (revised 20/12/2021)](https://compostfoundation.org/B) (checked on 29/10/2026)

### [Egg incubation calendar: candling, lockdown and hatch day](https://kristools.com/calculator/egg-incubation-calendar)

**Method**

- The setting day is day 0; each step is added in local calendar days.
- Forced-air incubator: 100 °F (37.8 °C), 99 °F (37.2 °C) for turkey and goose; still air runs 2 to 3 °F higher, 102 °F (38.9 °C) for chicken.
- Humidity on a wet-bulb thermometer: 85 to 87 °F (29.4 to 30.6 °C) for chicken, i.e. 58 to 60% relative humidity, then 90 °F (32.2 °C), 65% or more, for the last 3 days.
- Turn the eggs at least 4 to 6 times a day until the stop day (day 18 for chicken).

**Sources and dates:** [Mississippi State University Extension, Important incubation factors](https://extension.msstate.edu/agriculture/livestock/poultry/important-incubation-factors); [MSU Extension, Testing incubated eggs for embryo development](https://extension.msstate.edu/agriculture/livestock/poultry/testing-incubated-eggs-for-embryo-development) (checked on 29/10/2026)

## ID numbers and checks (20 tools)

### [QR Code Generator: Custom Codes for Links, Wi-Fi and vCards](https://kristools.com/calculator/qr-code-generator)

**Sources and dates:** error correction levels L, M, Q and H as described by [DENSO WAVE, inventor of the QR Code, error correction page](https://www.qrcode.com/en/about/error_correction.html) (checked on 14/10/2026).

### [Password Generator: Strong Random Passwords](https://kristools.com/calculator/password-generator)

**Sources and dates:** [NIST SP 800-63B-4, final version of July 2025](https://pages.nist.gov/800-63-4/sp800-63b.html): at least 15 characters for a single-factor password, at least 64 characters accepted, no composition rules; [CNIL deliberation no. 2022-100 of 21 July 2022](https://cnil.fr/fr/mots-de-passe-recommandations-pour-maitriser-sa-securite): 80 bits of entropy for a password with no additional measure (checked 14/10/2026).

### [Password Crack Time Calculator and Entropy Checker](https://kristools.com/calculator/password-crack-time-calculator)

**Calculation**
The alphabet counts 26 lowercase letters, 26 uppercase, 10 digits and 33 symbols, each group added as soon as one character of that type appears (a space or an accented letter counts as a symbol). Entropy = length × log2(alphabet), rounded to the bit. Time = alphabet^length ÷ rate, over the entire space.

**Sources and dates:** [CNIL deliberation no. 2022-100 of 21 July 2022](https://cnil.fr/fr/mots-de-passe-recommandations-pour-maitriser-sa-securite): at least 80 bits for a password used alone; [NIST SP 800-63B-4, final version of July 2025](https://pages.nist.gov/800-63-4/sp800-63b.html): at least 15 characters for single-factor use, 8 with multi-factor; [ANSSI guide on multi-factor authentication and passwords](https://messervices.cyber.gouv.fr/guides/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe), published 8 October 2021 (checked 14/10/2026).

### [vCard QR Code Generator for Digital Business Cards](https://kristools.com/calculator/vcard-qr-code-generator)

**Sources and dates:** [RFC 2426, vCard MIME Directory Profile](https://www.rfc-editor.org/rfc/rfc2426.txt), IETF, September 1998 (version 3.0); RFC 6350, August 2011 (version 4.0); ISO/IEC 18004 for QR codes and their error-correction levels (checked 14/10/2026).

### [Free EAN-13 Barcode Generator: Check Digit, SVG, PNG](https://kristools.com/calculator/ean-13-barcode-generator)

**Formula**
**Check digit** = (10 − (S mod 10)) mod 10, where S is the sum of the body digits weighted 3 and 1 alternately, starting with 3 on the rightmost digit. Starting from the right gives one rule for EAN-13 (12-digit body) and UPC-A (11 digits).

**Sources and dates:** [GS1 General Specifications](https://www.gs1.org/standards/barcodes-epcrfid-id-keys/gs1-general-specifications), Release 26.0 published in January 2026: §2.1.7.2 and §2.1.10 (GTIN-14, indicators 1 to 8 and 9), §5.3.2 and §5.12.3.2 (ITF-14 symbol), §7.9 (check digit); the next release is planned for January 2027. [GS1 Canada, What is a GTIN-14 and How to Use it](https://gs1ca.org/documents/standards/GS1CA-What-is-GTIN-14-and-How-to-Use-it-EN.pdf), Release 1.0, January 2026 (examples 7541234999997 and 990497300014). GTIN overview by [GS1 France](https://www.gs1.fr/code-gtin-lidentifiant-produit-incontournable) and [AECOC (GS1 Spain)](https://www.aecoc.es/web-blog/tipos-gtin/), check digit method by [GS1 Germany](https://events.gs1.de/fileadmin/gs1/basis_informationen/gs1-germany-pruefziffer-fuer-gtin-gln-sscc.pdf) (pages checked on 22/10/2026).

### [French public tenders search (BOAMP) by keyword and area](https://kristools.com/calculator/french-public-tenders)

**Sources and dates:** DILA, [BOAMP open data and API](https://www.boamp.fr/pages/donnees-ouvertes-et-api/), dataset [BOAMP on data.gouv.fr](https://www.data.gouv.fr/fr/datasets/boamp/), Etalab Open Licence (checked on 14/10/2026).

### [Pwned password check: has my password been leaked? (HIBP)](https://kristools.com/calculator/pwned-password-check)

**Sources and dates:** [Have I Been Pwned API documentation (range search, padding)](https://haveibeenpwned.com/API/v3), a service run by Troy Hunt, with no licensing requirement for Pwned Passwords; [NIST SP 800-63B, blocklist of compromised passwords](https://pages.nist.gov/800-63-4/sp800-63b.html) (checked 14/10/2026)

### [French Company Lookup by SIREN/SIRET: NAF, Officers](https://kristools.com/calculator/french-company-lookup)

**Sources and dates:** [Recherche d'entreprises API documentation](https://recherche-entreprises.api.gouv.fr/docs/); [API page on data.gouv.fr](https://www.data.gouv.fr/dataservices/api-recherche-dentreprises) (DINUM, limit of 7 calls per second); [INSEE French classification of activities (NAF)](https://www.insee.fr/fr/information/2406147) (checked on 14/10/2026)

### [What is my IP address? Public IPv4 and IPv6 lookup](https://kristools.com/calculator/what-is-my-ip-address)

**Sources and dates:** [ipify, public IP address API](https://www.ipify.org/); [RFC 1918, private addresses](https://www.rfc-editor.org/rfc/rfc1918); [RFC 6598, shared address space 100.64.0.0/10](https://www.rfc-editor.org/rfc/rfc6598) (checked 14/10/2026)

### [Validar CUIT: Argentina CUIT checker and CUIL from DNI](https://kristools.com/calculator/argentina-cuit-checker)

**The formula**
The CUIL (Código Único de Identificación Laboral, given to employees) and the CUIT (Clave Única de Identificación Tributaria, the tax ID) share the XX-XXXXXXXX-X format. The tool multiplies the first 10 digits by **5, 4, 3, 2, 7, 6, 5, 4, 3, 2**, adds them and computes **11 − (sum mod 11)**. A result of 11 gives 0. A result of 10 is never issued: the prefix changes to 23 for a person (digit 9 for a man, 4 for a woman) and to 33 for a company (digit 9).

**Sources and dates:** weights and the prefix 23 rule as given in standard CUIT technical documentation (ARCA does not publish them as a written rule), checked against AFIP's CUIT 33-69345023-9; official lookup of a number: [ARCA registration certificate (constancia de inscripción)](https://seti.afip.gob.ar/padron-puc-constancia-internet/ConsultaConstanciaAction.do) (checked on 15/10/2026).

### [Brazil CNPJ validator and generator (alphanumeric 2026)](https://kristools.com/calculator/brazil-cnpj-validator)

**The calculation**
Each character of the first 12 positions is converted: a digit keeps its value, a letter is worth its ASCII code − 48 (A = 17, B = 18, C = 19… Z = 42). First check digit: sum of the values × 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2; when the remainder of the sum divided by 11 is 0 or 1 the digit is 0, otherwise **11 − remainder**. The second covers the first 13 positions with weights 6, 5, 4, 3, 2, 9 down to 2.

**Sources and dates:** [Receita Federal, Alphanumeric CNPJ (IN RFB 2,229/2024)](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-alfanumerico); Serpro calculation rule (ASCII − 48 conversion, example 12.ABC.345/01DE-35) (checked on 15/10/2026).

### [Brazil CPF validator and generator (validar CPF)](https://kristools.com/calculator/brazil-cpf-validator)

**The calculation**
First check digit: add digits 1 to 9 multiplied by 10, 9, 8… 2 and take the remainder of the sum divided by 11; a remainder of 0 or 1 gives 0, otherwise the digit is **11 − remainder**. The second digit works the same way on the first 10 digits (including the first check digit) with weights 11 down to 2.

**Sources and dates:** check digit rule and tax region table published by Brazil's Receita Federal (tax education leaflet "CPF"); calculations redone on the examples above (checked on 15/10/2026).

### [Validar RUT: Chile RUT validator and check digit calculator](https://kristools.com/calculator/chile-rut-validator)

**The modulo 11 rule**
The RUT (Rol Único Tributario, tax number) and the RUN (Rol Único Nacional, the Chilean ID card number) share the same number and the same check digit. The tool reads the digits of the body from right to left, multiplies them by the weights 2, 3, 4, 5, 6, 7, 2, 3…, adds the products and computes **11 − (sum mod 11)**. Results 1 to 9 are the digit itself, 11 gives **0** and 10 gives **K**.

**Sources and dates:** modulo 11 algorithm as described in standard RUT documentation, checked against the SII's own RUT 60.803.000-K printed on its published invoices; official lookup service: [ChileAtiende, third-party tax status (SII)](https://www.chileatiende.gob.cl/fichas/3130-situacion-tributaria-de-terceros) (checked on 15/10/2026).

### [French Social Security Number Key Calculator (France NIR)](https://kristools.com/calculator/french-social-security-number)

**Recalculated examples**

- **INSEE example**: a man born in December 2021 in Coulommiers, 1 21 12 77 131 232. 1211277131232 mod 97 = 47, key = 97 − 47 = **50**.
- **Corse-du-Sud**: 2 91 01 2A 004 123 becomes 2910102004123, minus 1,000,000 = 2910101004123; remainder 61, key **36**.
- **Born in Algeria**: 1 75 03 99 352 012, remainder 44, key **53**.

**Sources and dates:** [INSEE, individual identifier: NIR](https://xml.insee.fr/schema/nir.html) (key formula and 2A/2B rule, 2A/2B numbering since 1976); [INSEE, Courrier des statistiques no. 8 (2022)](https://www.insee.fr/fr/information/6665188?sommaire=6665196) (Coulommiers example); [Service-public.fr, what the social security number means](https://www.service-public.gouv.fr/particuliers/vosdroits/F33078) (codes 99 and 91 to 96, checked 14/09/2026); [Decree no. 82-103 of 22 January 1982](https://www.legifrance.gouv.fr/loda/id/LEGITEXT000006063632) on the register (checked on 15/10/2026).

### [IBAN validator: modulo 97 check and length by country](https://kristools.com/calculator/iban-validator)

**Calculate an IBAN from a French RIB**
In France the BBAN is the RIB itself: the IBAN is FR, the check digits, then the 23 RIB characters (bank, branch, account, RIB key), with no bank-specific rule. The tool checks the RIB key first and gives no IBAN if it is wrong. Example: the RIB 20041 01005 0500013M026 06 followed by FR00 leaves a remainder of 84 modulo 97; the check digits are 98 − 84 = 14, so the IBAN is FR14 2004 1010 0505 0001 3M02 606.

**Sources and dates:** ISO 13616 and the SWIFT IBAN Registry, release 101 (structure of 89 countries, copied through the python-stdnum library because swift.com refuses direct downloads); RIB key algorithm as used by French banks (checked on 15/10/2026); CCC check digits from python-stdnum 2.2 (es.ccc module) and [CaixaBank](https://www.caixabank.es/particular/cuentas-bancarias/digito-control-cuenta-bancaria-p.html), checked against the SWIFT registry example; [Deutsche Bundesbank IBAN rules](https://www.bundesbank.de/en/tasks/payment-systems/services/iban-rules) and [circular 73/2012 of 18/12/2012](https://www.bundesbank.de/resource/blob/672034/9b2e7356ed7c4158fd606bdeea66f108/472B63F073F071307366337C94F8C870/2012-12-18-rs-73-data.pdf); Bundesbank public bank code file valid from 07/09 to 06/12/2026 (read on 22/10/2026).

### [Calcolo codice fiscale: Italy tax code generator and check](https://kristools.com/calculator/italy-tax-code-generator)

**The rules of the decree of 23/12/1976**

- **Surname**: the first 3 consonants, then vowels, then X (Rossi → RSS, Fo → FOX).
- **First name**: with 4 consonants or more, take the 1st, 3rd and 4th (Gianfranco → GFR); otherwise the surname rule applies (Mario → MRA).
- **Date**: 2 digits of the year, a month letter (A B C D E H L M P R S T for January to December), the day of birth, plus 40 for women (01 → 41).
- **Place**: cadastral (Belfiore) code of the municipality, or Z plus a country code for people born abroad. The tool has no municipality table: enter the code from ISTAT's list of municipalities.
- **Check**: characters in odd positions are converted with a special table, those in even positions by their value (0-9, A = 0 … Z = 25); the remainder of the sum divided by 26 gives the final letter.

**Sources and dates:** Ministerial decree of 23/12/1976 (calculation rules, cited in text); [Agenzia delle Entrate, codice fiscale FAQ](https://www.agenziaentrate.gov.it/portale/codice-fiscale-e-tessera-sanitaria/risposte-alle-domande-piu-frequenti-cittadini) (omocodia, value of codes calculated online); [ISTAT, list of Italian municipalities](https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/) (checked on 15/10/2026).

### [Validate CURP (Mexico): CURP checker with check digit](https://kristools.com/calculator/validate-curp-mexico)

**Sources and dates:** [Instructivo Normativo for assigning the CURP (DOF, 18/06/2018)](https://sidof.segob.gob.mx/notas/docFuente/5526717) for positions 11 and 17; [RENAPO rules for CURP assignment procedures (22/10/2021)](https://www.gob.mx/cms/uploads/attachment/file/681698/reglas_para_la_ejecucion_de_los_procedimientos_asignacion_de_la_curp.pdf) for rules 1.8 to 1.18 (substitute X). The official text does not spell out the check-digit algorithm; the tool's algorithm was tested on real CURPs (checked on 15/10/2026).

### [Validate RFC (Mexico): tax ID checker with check digit](https://kristools.com/calculator/validate-rfc-mexico)

**Sources and dates:** SAT, filling guide for the global CFDI, version 4.0 (generic RFC XAXX010101000 for the general public). The check-digit algorithm is not published in an official text consulted; it was tested on real RFCs printed on CFDI invoices, including the SAT's own (checked on 15/10/2026).

### [Portugal NIF validator: check a número de contribuinte](https://kristools.com/calculator/portugal-nif-validator)

**Sources and dates:** Decreto-Lei n.º 14/2013 of 28 January 2013 (articles 2, 4 and 11, definition of the NIF and of the 45 and 5 ranges); list of prefixes from public documentation (encyclopedia citing DL 14/2013 and the Portal das Finanças manual), not confirmed on the primary source; modulo 11 rule recomputed on the examples above (checked on 15/10/2026).

### [Letra DNI calculator: check a DNI or NIE letter (Spain)](https://kristools.com/calculator/dni-or-nie-letter-spain)

**The rule**
The DNI number (8 digits) is divided by 23. The remainder, from 0 to 22, points to a letter in the official table: 0 = T, 1 = R, 2 = W, 3 = A … 14 = Z … 22 = E. The letters I, O, U and Ñ are never used so they cannot be confused with 1, 0, V and N. A foreigner's NIE (X, Y or Z plus 7 digits) follows the same calculation once the leading letter is replaced: X = 0, Y = 1, Z = 2.

**Sources and dates:** [Spanish Ministry of the Interior, “Cálculo del dígito de control del NIF/NIE”](https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/dni/calculo-del-digito-de-control-del-nif-nie/), which gives the 23-letter table and the X/Y/Z conversion; the number and its check letter are set by article 12 of Real Decreto 255/2025 of 1 April (checked on 15/10/2026).

## Travel (17 tools)

### [Currency Converter with Daily Reference Exchange Rates](https://kristools.com/calculator/currency-converter)

**How it works**
Whenever you change the amount or a currency, the tool queries the public Frankfurter service, historically fed by the European Central Bank's reference rates. If that service does not respond, it falls back on the open.er-api.com API. The rate is cached for one hour in your browser. The tool shows the rate to four decimals (1 EUR = x USD), the result to two decimals and the update date supplied by the service. The swap button reverses the two currencies.

**Sources and dates:** [European Central Bank euro reference rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html), the original source of the Frankfurter service, published every working day at around 16:00 CET [since 1 July 2016](https://www.ecb.europa.eu/press/pr/date/2015/html/pr151207.en.html), for information purposes, set through the daily concertation procedure between central banks at around 14:10 CET. (checked 14/10/2026)

### [Time Zone Meeting Planner: Best Hours Across Cities](https://kristools.com/calculator/time-zone-meeting-planner)

**Calculation and offsets used**
Each city's offset is read for today's date in its time zone (Europe/Paris, America/New_York…), daylight saving time included: Paris UTC+2 in summer and UTC+1 in winter, London UTC+1 or UTC+0, New York UTC−4 or UTC−5, San Francisco UTC−7 or UTC−8, Tokyo UTC+9 all year, Sydney UTC+11 from October to April and UTC+10 the rest of the year. The abbreviation follows the season (CET or CEST, EST or EDT…). The reference city is the first active city in that order; the slider sets its time in one-hour steps.

**Sources and dates:** [Directive 2000/84/EC](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A32000L0084) on summer time (last Sunday of March to last Sunday of October, at 1:00 UTC); [US federal rule](https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst) from the Energy Policy Act of 2005 (second Sunday of March to first Sunday of November, since 2007); [New South Wales Government](https://www.nsw.gov.au/about-nsw/daylight-saving), daylight saving from 4 October 2026 to the first Sunday of April (checked 14/10/2026).

### [EU Flight Compensation Calculator (Regulation EC 261/2004)](https://kristools.com/calculator/eu-flight-compensation-calculator)

**Sources and dates:** [Regulation (EC) 261/2004, Articles 5 to 7](https://eur-lex.europa.eu/eli/reg/2004/261/oj), in force since 17 February 2005; [Regulation (EU) 2026/2202 of 16 September 2026](https://eur-lex.europa.eu/eli/reg/2026/2202/oj), applicable from 23 October 2027; [European Commission, announcement of the 15 June 2026 agreement](https://transport.ec.europa.eu/news-events/news/commission-welcomes-landmark-agreement-revised-air-passenger-rights-2026-06-15_en) (checked 14/10/2026).

### [Schengen 90/180-Day Rule Calculator](https://kristools.com/calculator/schengen-90-180-day-rule-calculator)

**How the tool calculates**

- **Rolling window**: the reference date plus the 179 days before it, i.e. 180 calendar days.
- **Days used**: every day inside an entered stay, both ends included; overlapping stays are not counted twice.
- **Days remaining** = 90 − days used in the window. Above 90, the tool flags an overstay.
- **Maximum stay**: the tool simulates an entry on the reference date and adds one day at a time as long as no 180-day window exceeds 90 days. Older stays dropping out of the window free up days along the way.

**Sources and dates:** Schengen Borders Code, Regulation (EU) 2016/399, Art. 6: the entry date is the first day of stay and the exit date the last (quoted in the [European Commission short-stay calculator manual](https://ec.europa.eu/assets/home/visa-calculator/docs/short_stay_schengen_calculator_user_manual_fr.pdf), EUR-Lex not readable online); [French government Service-public.fr page on Schengen short-stay visas (checked 13/08/2026)](https://www.service-public.gouv.fr/particuliers/vosdroits/F16146). Entry/Exit System (EES): progressive start on 12/10/2025, fully operational since 10/04/2026 ([Polish government, April 2026](https://www.gov.pl/web/usa-en/entryexit-system---full-implementation-from-april-10th-2026)). ETIAS: [eu-LISA, March 2026](https://www.eulisa.europa.eu/news-and-events/news/eu-lisa-management-board-reviews-implementation-key-systems-and-agency) announced a launch at the end of 2026, a date not confirmed as of 14/10/2026. (checked 14/10/2026)

### [EU Roaming Fair Use Calculator: Data Allowance Abroad](https://kristools.com/calculator/eu-roaming-fair-use-calculator)

**Formula**

- Price excluding VAT: price incl. VAT / (1 + VAT).
- Minimum roaming allowance: 2 × net price / wholesale cap per GB, capped at the domestic allowance.
- Excess: (days × GB per day) − allowance.
- Maximum extra charge: excess × wholesale cap × (1 + VAT).

**Sources and dates:** [Regulation (EU) 2022/612, Articles 7 and 11](https://eur-lex.europa.eu/eli/reg/2022/612/oj): wholesale cap of €1.10 per GB excluding VAT from 1 January 2026 and €1.00 from 1 January 2027, surcharges limited to that cap, regulation in force until 30 June 2032; [Implementing Regulation (EU) 2016/2286, Article 4](https://eur-lex.europa.eu/eli/reg_impl/2016/2286/oj): allowance of at least twice the volume obtained by dividing the net price by the cap; [European Commission, Roaming page](https://digital-strategy.ec.europa.eu/en/policies/roaming) (updated 13/07/2026) (checked 14/10/2026).

### [Road Trip Gas Calculator: Fuel, Tolls and Cost Per Person](https://kristools.com/calculator/road-trip-gas-calculator)

**Calculation**

- Total distance = distance × 2 when the round-trip option is ticked.
- Imperial mode (default, designed for the US): gallons = miles ÷ MPG; metric mode: litres = km ÷ 100 × L/100 km.
- Tolls: the amount entered is for **one direction**. It is doubled when the round-trip option is ticked, and the doubled total is shown under the field. Parking is entered separately and counted once.
- Optional wear and tear, off by default: total distance × rate per mile or per km.
- Total cost = fuel + tolls + parking + any wear; cost per mile or km = total cost ÷ total distance.
- Share per person = total cost ÷ number of people (1 to 10), driver included. With the "Driver rides free" option, the total is divided among the passengers only (number of people − 1).
- CO₂ = gallons × 8.887 kg or litres × 2.348 kg (the same gasoline factor per litre), so both modes give the same result.

**Sources and dates:** imperial default price = US regular gasoline average, $4.331/gal for the week of 10/12/2026 ([EIA, Gasoline and Diesel Fuel Update](https://www.eia.gov/petroleum/gasdiesel/)); 8,887 g of CO₂ per gallon of gasoline ([EPA, updated 08/04/2026](https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-calculations-and-references)); in metric mode, that factor divided by 3.785 L per gallon, i.e. 2.348 kg per litre. Checked on 10/14/2026.

### [Airline Baggage Size Checker: Cabin and Checked Bag Weight](https://kristools.com/calculator/airline-baggage-size-checker)

**Calculation**

Cabin and under-seat: each side must stay within the limit. Checked: length + width + height ≤ linear limit. Weight = empty bag + estimated contents (trousers 0.5 kg, top 0.2 kg, jacket 1.2 kg, pair of shoes 0.9 kg) + toiletries, electronics and extras. When no weight is published for the under-seat bag, the tool uses 8 kg.

**Sources and dates:** [Ryanair, free 40 × 30 × 20 cm bag](https://corporate.ryanair.com/news/ryanair-rolls-out-bigger-bag-sizers-at-allairports-from-thurs-4-sept/) (since 04/09/2025); [easyJet, Cabin bags](https://www.easyjet.com/en/help/baggage/cabin-bags); [Lufthansa, Free baggage rules](https://www.lufthansa.com/de/en/freigepaeck-regeln) and the "Carry-on baggage" page on the same site (checked on 10/22/2026); [Wizz Air, Cabin baggage](https://www.wizzair.com/en-gb/help-centre/booking-information-and-services/baggage/baggage-allowance/cabin-baggage); [Emirates, Checked baggage](https://www.emirates.com/english/before-you-fly/baggage/checked-baggage/). Air France, Transavia and Vueling: indicative values, cross-checked by search; Delta publishes no weight limit, the tool applies 15 kg (checked 14/10/2026)

### [Shoe Size Converter: US, EU, UK, JP and Clothing Sizes](https://kristools.com/calculator/shoe-size-converter-us-eu)

**Sources and dates:** the Mondopoint designation (foot length in millimetres) is defined by ISO 9407 (2019 edition) and clothing sizes by body measurements by the EN 13402 series; these paid standards are cited without links and were not consulted online (14/10/2026). The tool's tables do not reproduce their values.

### [Smart Luggage Packing List & Travel Checklist Generator](https://kristools.com/calculator/luggage-packing-list)

**The rules applied**

- Days counted = trip length (1 to 60 days), or at most 4 days if you can do laundry on site.
- Underwear, socks and tops = days + 1; trousers, jeans or shorts = days ÷ 2.5 rounded up (at least 1). Everything is doubled for a couple.
- Context extras: coat, hat-scarf-gloves and 2 thermal base layers per person in cold climates; 2 swimsuits, sunglasses and sandals for hot climates or beach trips; rain jacket and hiking boots for hiking; 2 formal outfits and dress shoes for business trips.
- Fixed sections: toiletries, electronics (chargers, power bank in the cabin, plug adapter), documents and money, first-aid kit. You can tick items off and add your own.

**Sources and dates:** the tool's reminder on cabin liquids (containers of 100 ml at most in a resealable transparent bag of up to one litre, medicines and baby food excepted) matches the EU page [Your Europe: luggage restrictions](https://europa.eu/youreurope/citizens/travel/carry/luggage-restrictions/index_fr.htm) (last checked by the EU on 16/06/2026). Some airports with newer scanners apply different rules, so check with your departure airport (checked 14/10/2026).

### [World Meeting Time Finder Across Time Zones](https://kristools.com/calculator/meeting-time-finder)

**The calculation**
Local time = UTC hour + city offset, modulo 24. Each UTC hour gets a score of 100 × the lowest mark + the sum of marks, so an hour where nobody is in the middle of the night always beats an hour with a better total. On a tie, the earliest UTC hour wins.

**Sources and dates:** EU Directive 2000/84/EC (summer time from the last Sunday in March to the last Sunday in October); [US rules as presented by NIST](https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst) (second Sunday in March to first Sunday in November, Energy Policy Act of 2005); [New South Wales Government](https://www.nsw.gov.au/about-nsw/daylight-saving) for Sydney (checked 14/10/2026).

### [Speed vs Fuel Cost Calculator: Is Driving Faster Worth It?](https://kristools.com/calculator/speed-vs-fuel-cost-calculator)

**Sources and dates:** [ADEME Base Carbone](https://data.ademe.fr/datasets/base-carboner), version 23.6 (data of 3 July 2025): SP95-E10 petrol 2.20 kg CO₂e/L and B7 diesel 2.49 kg/L for combustion, 2.69 and 3.10 kg/L including upstream, biofuel blend included and biogenic CO₂ excluded; [ADEME guide on using less fuel](https://librairie.ademe.fr/mobilite-et-transports/5432-comment-consommer-moins-de-carburants-.html) (April 2026); [CGDD report on low-carbon mobility](https://www.ecologie.gouv.fr/sites/default/files/publications/rapport_cgdd_01_mobilite_bas_carbone_fevrier2022.pdf) (February 2022) (checked on 14/10/2026).

### [Fuel prices in France: cheapest petrol stations near you](https://kristools.com/calculator/fuel-prices-in-france)

**Sources and dates:** French Ministry of the Economy (DGCCRF), dataset [Fuel prices in France, live feed v2](https://data.economie.gouv.fr/explore/dataset/prix-des-carburants-en-france-flux-instantane-v2/), Etalab Open Licence 2.0, fed by the [prix-carburants.gouv.fr open data feed](https://www.prix-carburants.gouv.fr/rubrique/opendata/); reporting duty set by the French order of 12 December 2006 (checked on 14/10/2026).

### [GPS Coordinates France: Address to Latitude and Longitude](https://kristools.com/calculator/gps-coordinates-france)

**The formula**
From decimal to DMS: the degrees are the whole part, the decimal part × 60 gives the minutes, and the remainder of the minutes × 60 gives the seconds. The other way: degrees + minutes ÷ 60 + seconds ÷ 3,600. A southern latitude or a western longitude is negative in decimal form (S and W in DMS). Latitude runs from −90 to 90 and longitude from −180 to 180.

**Sources and dates:** [Géoplateforme geocoding service (IGN)](https://cartes.gouv.fr/aide/fr/guides-utilisateur/utiliser-les-services-de-la-geoplateforme/geocodage/), queried live; [French national address database (BAN)](https://www.data.gouv.fr/datasets/base-adresse-nationale), Etalab Open Licence 2.0, updated daily (checked on 14/10/2026)

### [Live earthquake map: latest earthquakes worldwide (USGS)](https://kristools.com/calculator/live-earthquake-map)

**Sources and dates:** [USGS, earthquake GeoJSON feeds](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php); [USGS, ComCat event terms](https://earthquake.usgs.gov/data/comcat/data-eventterms.php); USGS FAQ “Moment magnitude, Richter scale” (checked 15/10/2026)

### [Vélib' availability in real time: Paris stations near me](https://kristools.com/calculator/velib-availability)

**Sources and dates:** [Paris Data, "Vélib - Vélos et bornes - Disponibilité temps réel" dataset (ODbL licence)](https://opendata.paris.fr/explore/dataset/velib-disponibilite-en-temps-reel/) (checked 15/10/2026)

### [EU customs allowance calculator: €430, tobacco and alcohol](https://kristools.com/calculator/eu-customs-allowance-calculator)

**How the tool calculates**
The threshold depends on the means of transport and on age. Because an item's value cannot be split, the tool looks for the combination of items with the highest total that stays under the threshold; the rest must be declared, and customs duty and VAT apply to their **full value**. Tobacco and spirits are counted as shares of the allowance: the shares must not add up to more than 100%.

**Sources and dates:** Directive 2007/74/EC of 20 December 2007 (Art. 7 to 10), thresholds in force since 1 December 2008, and Regulation (EC) No 1186/2009, Art. 41; [French customs, goods bought outside the EU](https://www.douane.gouv.fr/demarche/vous-rapportez-du-tabac-de-lalcool-ou-dautres-marchandises-achetees-hors-de-lunion); [Your Europe, alcohol and tobacco](https://europa.eu/youreurope/citizens/travel/carry/alcohol-tobacco-cash/index_fr.htm) (checked on 15/10/2026).

### [Motorway Vignette Calculator: Switzerland, Austria, Slovenia](https://kristools.com/calculator/motorway-vignette-calculator)

**Sources and dates:** [Swiss FOCBS, vignette FAQ](https://www.bazg.admin.ch/bazg/fr/home/infos-pour-particuliers/documents-de-voyage-et-redevances-routieres/vignette-autobahngebuehren/faq-vignette.html); [ASFINAG, 2026 vignette prices](https://www.asfinag.at/en/toll/vignette/) (in force since 1 December 2025); [DARS, e-vignette](https://evinjeta.dars.si/en) (checked on 15/10/2026).

## School and learning (13 tools)

### [Scientific Calculator & Function Grapher](https://kristools.com/calculator/scientific-calculator)

**Methods used**

- **Roots**: the active curve is evaluated at 400 points across the visible window; each sign change gives a root by linear interpolation (up to 5).
- **Extrema**: a point higher (or lower) than both neighbours is kept as a local maximum (or minimum).
- **Derivative and tangent**: f′(x₀) ≈ (f(x₀ + h) − f(x₀ − h)) / 2h with h = 10⁻⁵.
- **Integral**: Simpson’s 1/3 rule over 200 subintervals between a and b.
- **Equations**: discriminant Δ = b² − 4ac for quadratics, Cardano’s method (depressed form t³ + pt + q) for cubics, determinants for a 2 × 2 system.
- **Statistics**: variance divides by n (population variance); Q1 and Q3 are read at positions ⌊0.25 n⌋ and ⌊0.75 n⌋ of the sorted data.

**Sources and dates:** CODATA physical constants; h, N_A, k_B and e have been exact since the SI revision of 20/05/2019 (c since 1983); electron mass 9.1093837139 × 10⁻³¹ kg per [NIST, CODATA 2022 values](https://physics.nist.gov/cgi-bin/cuu/Value?me). (checked 14/10/2026)

### [Pomodoro Timer: 25-Minute Focus Sessions and Breaks](https://kristools.com/calculator/pomodoro-timer)

**Sources and dates:** [Pomodoro Technique, Francesco Cirillo's website](https://www.pomodorotechnique.com/what-is-the-pomodoro-technique/): 25-minute sessions (checked 14/10/2026). The break lengths (3 to 5 minutes, then 15 to 30 minutes after four sessions) follow the usual presentation of the method; indicative value, not verified against an online primary source.

### [Book Reading Time, WPM Speed & Daily Goal Planner](https://kristools.com/calculator/book-reading-time)

**The formula**
**Total time (min) = pages × words per page ÷ speed (WPM)**. The tool also derives minutes per page (words per page ÷ WPM) and pages read per minute.

**Sources and dates:** M. Brysbaert’s meta-analysis (190 studies, 18,573 participants) puts adult silent reading in English at 238 WPM for non-fiction and 260 WPM for fiction, with most adults between 175 and 300 WPM: [Brysbaert, “How many words do we read per minute?”, Journal of Memory and Language 109, 2019](https://doi.org/10.1016/j.jml.2019.104047) (checked 14/10/2026).

### [French lycée bac results: pass rate, honours, value added](https://kristools.com/calculator/french-lycee-bac-results)

**Sources and dates:** DEPP, French Ministry of Education, dataset [Value-added indicators of general and technological lycées](https://data.education.gouv.fr/explore/dataset/fr-en-indicateurs-de-resultat-des-lycees-gt_v2/), Etalab Open Licence 2.0, latest published session: 2025 (checked on 14/10/2026).

### [French school holidays by zone A, B, C: dates and countdown](https://kristools.com/calculator/french-school-holidays)

**Sources and dates:** French Ministry of Education school calendar, dataset [Le calendrier scolaire (data.education.gouv.fr)](https://data.education.gouv.fr/explore/dataset/fr-en-calendrier-scolaire/), Etalab Open Licence 2.0, and the [school calendar page (education.gouv.fr)](https://www.education.gouv.fr/calendrier-scolaire-100148) (checked on 14/10/2026).

### [Wikipedia summary of any topic: intro, image and link](https://kristools.com/calculator/wikipedia-summary)

**Sources and dates:** [MediaWiki, REST API](https://www.mediawiki.org/wiki/API:REST_API); [MediaWiki, Opensearch API](https://www.mediawiki.org/wiki/API:Opensearch); [Creative Commons, CC BY-SA 4.0 licence](https://creativecommons.org/licenses/by-sa/4.0/); [Wikimedia Foundation, Terms of Use](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use) (checked 15/10/2026)

### [ISBN lookup: find a book, check digit, ISBN-10 to 13](https://kristools.com/calculator/isbn-lookup)

**Sources and dates:** [Open Library, Books API documentation](https://openlibrary.org/dev/docs/api/books); [Open Library, data licensing](https://openlibrary.org/developers/licensing); ISO 2108 standard (International Standard Book Number) (checked 15/10/2026)

### [Long division calculator: step by step with remainder](https://kristools.com/calculator/long-division-calculator)

**Sources and dates:** [Eduscol, Poser et effectuer des opérations (CM2, 2026)](https://eduscol.education.gouv.fr/sites/default/files/document/2026evaluationdebutcm2mathematiquesficheinterventionposereffectueroperations-129484.pdf); [Department for Education, Mathematics Appendix 1 (2013)](https://www.gov.uk/government/uploads/system/uploads/attachment_data/file/238967/Mathematics_Appendix_1.pdf); [PIKAS (DZLM), Schriftliche Division (2022)](https://pikas.dzlm.de/pikasfiles/uploads/upload/Material/unterricht_neu/zahlen_und_operationen/zr_1mio/schriftliche_division/lad_mathematische_themen_klasse_4_komplett_2022_schriftlichedivision.pdf) (checked on 29/10/2026)

### [Hiragana and katakana chart: stroke order and quiz](https://kristools.com/calculator/hiragana-katakana-chart)

**Sources and dates:** [Hiroshima Prefecture, passport Hepburn table (03/02/2025)](https://www.pref.hiroshima.lg.jp/soshiki/38/1167961172072.html); [KanjiVG, Ulrich Apel (CC BY-SA 3.0)](https://kanjivg.tagaini.net); [WanaKana (MIT)](https://github.com/WaniKani/WanaKana) (checked 29/10/2026)

### [Flashcard maker with spaced repetition (SM-2) and CSV import](https://kristools.com/calculator/flashcard-maker)

**The formula**

- Intervals: I(1) = 1 day, I(2) = 6 days, then I(n) = I(n−1) × EF, rounded up to the next day.
- Easiness factor: EF' = EF + (0.1 − (5 − q) × (0.08 + (5 − q) × 0.02)), never below 1.3. A 5 raises it by 0.10, a 4 leaves it unchanged, a 3 lowers it by 0.14.
- Grade below 3: the card restarts at I(1) without changing its EF.
- Grade below 4: the card comes back at the end of the session until it gets a 4 or 5; these re-drills do not change its schedule.

**Sources and dates:** [P. Wozniak, SuperMemo 2: Algorithm (1990)](https://super-memory.com/english/ol/sm2.htm) (checked on 29/10/2026)

### [Morse code translator with sound, light and practice mode](https://kristools.com/calculator/morse-code-translator)

**Sources and dates:** [ITU-R M.1677-1 (10/2009)](https://www.itu.int/dms_pubrec/itu-r/rec/m/R-REC-M.1677-1-200910-I!!PDF-E.pdf); [J. Bloom, ARRL, QEX (04/1990)](https://www.arrl.org/files/file/Technology/x9004008.pdf); [W3C, WCAG 2.3.1](https://www.w3.org/WAI/WCAG21/Understanding/three-flashes-or-below-threshold.html) (checked on 29/10/2026)

### [Typing speed test: words per minute and accuracy](https://kristools.com/calculator/typing-speed-test)

**Method**
The timer starts on the first keystroke. Each character you type is compared with the expected character at the same position. The tool reports:

- **net speed** = correct characters ÷ 5 ÷ minutes;
- **raw speed** = typed characters ÷ 5 ÷ minutes;
- **accuracy** = correct keystrokes ÷ keystrokes, where a corrected mistake still counts.

**Sources and dates:** [I. Scott MacKenzie, “A Note on Calculating Text Entry Speed”, York University](https://www.yorku.ca/mack/RN-TextEntrySpeed), 5-character word, in use since the early 1900s (checked on 29/10/2026)

### [Weighted grade calculator: credits, scales and target](https://kristools.com/calculator/weighted-grade-calculator)

**Formula and grade needed**
Average = Σ(grade × weight) ÷ Σ weights, the rule Spanish universities apply with credits (RD 1125/2003, art. 5.3). To reach a target T with an exam of weight w: x = (T × (Σ weights + w) − Σ(grade × weight)) ÷ w. With 77 points over 6 weights, reaching 13 with a weight-2 exam takes (13 × 8 − 77) ÷ 2 = 13.5.

**Sources and dates:** [BOE, Royal Decree 1125/2003](https://www.boe.es/buscar/act.php?id=BOE-A-2003-17643); [education.gouv.fr, baccalauréat général](https://www.education.gouv.fr/reussir-au-lycee/le-baccalaureat-general-10457); [KMK, Ländervereinbarung 2020, art. 26](https://kmk.org/fileadmin/veroeffentlichungen_beschluesse/2020/2020_10_15-Laendervereinbarung.pdf); [Fedlex, ORM (SR 413.11), art. 26](https://www.fedlex.admin.ch/eli/cc/2023/373/de); [Gazzetta Ufficiale, DPR 122/2009, art. 4](https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.progressivo=0&art.idArticolo=4&art.versione=1&art.codiceRedazionale=009G0130&art.dataPubblicazioneGazzetta=2009-08-19&art.idGruppo=0&art.idSottoArticolo1=10&art.idSottoArticolo=1&art.flagTipoArticolo=0); Decree-Law 42/2005, art. 15, Diário da República (checked on 28/11/2026).

## Office and documents (21 tools)

### [Email Signature Generator: HTML for Gmail and Outlook](https://kristools.com/calculator/email-signature-generator)

**Sources and dates:** [Gmail Help article on creating a Gmail signature](https://support.google.com/mail/answer/8395): 10,000 characters at most, images included (checked on 14/10/2026).

### [Meeting Cost Calculator by Salary and Attendees](https://kristools.com/calculator/meeting-cost-calculator)

**The formula**
Cost per minute = average annual gross salary × 1.45 ÷ (1,607 × 60) × number of attendees. The total multiplies this by the planned duration. In live mode the tool divides the cost per minute by 60 and adds it every second while the timer runs.

**Sources and dates:** French statutory working time of 35 hours a week for all companies since 1 January 2002, i.e. 1,607 hours a year according to the [INSEE definition](https://www.insee.fr/fr/metadonnees/definition/c1539). The 1.45 factor is an unverified assumption of the tool (checked 14/10/2026).

### [PDF Watermark Remover (Visual Masking in Browser)](https://kristools.com/calculator/pdf-watermark-remover)

**How it works**

- The first page is shown as a preview; you draw, move or resize a box over the element to hide.
- The box coordinates are converted into PDF points (1 point = 1/72 inch) and applied at the same position, measured from the top of the page, on every page.
- Automatic colour mode: for each page, the tool reads one pixel 5 points below and to the right of the box and fills the rectangle with that colour. Manual mode: a single colour, white by default. Image mode: a PNG or JPG stretched to the exact size of the box.
- The file downloads as cleaned_ followed by the original name.

**Sources and dates:** [Article L335-3-2 of the French Intellectual Property Code](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000020740295), in force since 14 June 2009, referring to Article L331-11; [Article 7 of Directive 2001/29/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32001L0029); [17 U.S.C. § 1202](https://www.copyright.gov/title17/92chap12.html) in the United States (checked 14/10/2026).

### [Readability Checker: Flesch Score and Gunning Fog Index](https://kristools.com/calculator/readability-checker)

**Sources and dates:** Rudolf Flesch, “[A New Readability Yardstick](https://doi.org/10.1037/h0057532)”, Journal of Applied Psychology, 1948; Robert Gunning, The Technique of Clear Writing, 1952; Flesch and Fog formulas checked on 14/10/2026; Kandel and Moles French adaptation, 1958: indicative value, not verified

### [Date Calculator: Days Between Dates and Working Days](https://kristools.com/calculator/date-calculator)

**What the tool calculates**

- **Duration** in years, months and days, plus totals in days, hours and weeks (days ÷ 7, one decimal). Dates are read in local time at the time entered (00:00 by default).
- **Business days**: every Monday to Friday that is not a public holiday, from the start day included to the end day excluded (included if the box is ticked).
- **Adding or subtracting** days, business days, weeks, months or years; an age tab and a day sheet (weekday, leap year, Chinese, Islamic and Hebrew calendars).

**Sources and dates:** United States: [OPM, Federal Holidays](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/); France: [French Labour Code, art. L3133-1](https://www.legifrance.gouv.fr/codes/id/LEGISCTA000033008129/) (in force since 10 August 2016) and [service-public.fr, public holidays in the private sector](https://www.service-public.gouv.fr/particuliers/vosdroits/F2405); United Kingdom: [GOV.UK, Bank holidays](https://www.gov.uk/bank-holidays); Germany: [Federal Ministry of the Interior (BMI), national holidays](https://www.bmi.bund.de/DE/themen/verfassung/staatliche-symbole/nationale-feiertage/nationale-feiertage-node.html); Spain: [BOE, 2026 public holidays](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-21667); Brazil: [Ministry of Management, 2026 holiday calendar (Portaria MGI nº 11.460/2025)](https://www.gov.br/gestao/pt-br/assuntos/noticias/2025/dezembro/confira-o-calendario-oficial-de-feriados-nacionais-e-pontos-facultativos-em-2026); Italy: [Normattiva, Law 260/1949, art. 2](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1949-05-27;260~art2) (checked 27 October 2026).

### [Unit Converter: Length, Weight, Temperature and More](https://kristools.com/calculator/unit-converter)

**The method**
When the page opens, it converts 10 km to miles: 10 × 1,000 ÷ 1,609.344 = **6.213712 mi**. The rounded answer, 10 km = 6.21 mi, appears at the top, and while the conversion is between km and miles, a table under the result gives 1, 5 and 10 km, the half marathon and the marathon in miles, then 1, 5, 10 and 26.2 miles in km. For 1 metre in feet: 1 × 1 ÷ 0.3048 = **3.28084 ft**. Temperatures are not proportional and go through degrees Celsius: °C = (°F − 32) × 5/9, K = °C + 273.15, °R (Rankine) = (°C + 273.15) × 9/5, °Ré (Réaumur) = °C × 4/5. 100 °F gives 37.777778 °C.

**Sources and dates:** SI units and prefixes from the [BIPM SI Brochure, 9th edition (2019), updated in 2026](https://www.bipm.org/en/publications/si-brochure); international foot fixed at exactly 0.3048 m since 1959, US survey foot retired after 31/12/2022: [NIST, Ending the Era of the U.S. Survey Foot](https://www.nist.gov/pml/us-surveyfoot) (checked 14/10/2026); marathon (42.195 km, 26 miles 385 yards) and half marathon (21.0975 km) distances: World Athletics, [Marathon](https://worldathletics.org/disciplines/road-running/marathon) and [Half Marathon](https://worldathletics.org/disciplines/road-running/half-marathon) pages (checked 22/10/2026).

### [Deep Work Time Audit, Interruption Cost & Focus Ratio](https://kristools.com/calculator/deep-work-time-audit)

**The four indicators and their formulas**

- Deep work: max(0.5; day − meetings − email − 0.2 × interruptions), rounded to 0.1 h. The card turns green from 40% of the day.
- Shallow work: meetings + email and admin.
- Refocus loss: the hours removed from deep work, i.e. 0.2 h × interruptions (12 minutes each), within the time left after meetings and email, minus the 0.5 h deep work minimum.
- Annual cost: fragmented hours × 225 days × hourly cost, where fragmented hours (the day minus deep and shallow work) equal the refocus loss.All indicators use the same 0.2 h per interruption: the displayed loss matches the hours removed from deep work.

**Sources and dates:** [Gallup Business Journal, interview with Gloria Mark (UC Irvine)](https://news.gallup.com/businessjournal/23146/too-many-interruptions-work.aspx), published 8 June 2006: interrupted tasks resumed on average after 23 min 15 s (checked 14/10/2026).

### [Printing Cost per Page Calculator: Toner and Paper](https://kristools.com/calculator/printing-cost-per-page-calculator)

**Formulas used**

- Sheet cost = ream price ÷ 500.
- Paper cost per page = duplex share × (sheet ÷ 2) + single-sided share × sheet.
- Real yield = rated yield ÷ (selected coverage ÷ 5%), with a 100-page floor.
- Black-and-white page = black toner ÷ real black yield + paper; colour page = colour pack ÷ real colour yield + black toner ÷ black yield + paper.

**Sources and dates:** A-series sizes per [ISO 216:2007](https://www.iso.org/standard/36631.html) (derived from the German DIN 476 standard); toner cartridge yield measured under [ISO/IEC 19752:2025](https://www.iso.org/standard/88924.html) (monochrome) and [ISO/IEC 19798:2025](https://www.iso.org/standard/88925.html) (colour), on test pages of about 5% coverage per colour (checked 14/10/2026).

### [Slack, Teams and Discord Message Formatter](https://kristools.com/calculator/discord-message-formatter)

**Sources and dates:** [Slack, Format your messages in Slack with markup](https://slack.com/help/articles/360039953113); [Discord, Markdown Text 101](https://support.discord.com/hc/en-us/articles/210298617-Markdown-Text-101-Chat-Formatting-Bold-Italic-Underline); [Microsoft, Use Markdown formatting in Microsoft Teams](https://support.microsoft.com/en-us/teams/chat/use-markdown-formatting-in-microsoft-teams) (pages checked 14/10/2026).

### [Productivity, Utilization Rate & Interruption Cost](https://kristools.com/calculator/utilization-rate)

**Formulas**

- Utilization = billable hours ÷ total weekly hours × 100.
- Time lost per day = interruptions × refocus minutes ÷ 60, capped at 6 h; then × 5 days and × 44 working weeks a year.
- Loaded hourly cost = annual gross salary × 1.42 ÷ (44 × weekly hours).
- Deep Work = daily hours − time lost − (admin hours + training and BizDev hours) ÷ 5, as a share of the day.

**Sources and dates:** the average of 23 minutes and 15 seconds to get back to an interrupted task comes from Gloria Mark's research at the University of California, Irvine, as reported in a Fast Company interview; the tool defaults to 15 minutes (checked 14/10/2026).

### [Work From Home vs Office Commute Cost Calculator](https://kristools.com/calculator/work-from-home-vs-office)

**The formulas**

- Daily car commute = (2 × one-way distance ÷ 100) × cost per 100 km + monthly tolls and parking ÷ 21.65 days.
- Daily transit commute = pass price × (1 − employer share) ÷ 21.65 days, counted only if you no longer go to the office at all.
- Lunch gain = office lunch − home lunch (never negative).
- Daily saving = commute + lunch gain − (home energy − employer remote-work allowance).
- Annual saving = daily saving × remote days per week × weeks worked.

**Sources and dates:** French remote-work allowance exempt from contributions at €2.70 per day up to €59.40 per month without a collective agreement, €3.30 and €72.60 with one ([Entreprendre Service Public, news of 7 January 2026](https://entreprendre.service-public.gouv.fr/actualites/A18043), 2026 scale); mandatory 50% employer share of transit passes (French Labour Code, art. [R3261-1](https://code.travail.gouv.fr/code-du-travail/r3261-1)); monthly Navigo pass at €90.80 since 1 January 2026 ([Île-de-France Mobilités](https://www.iledefrance-mobilites.fr/titres-et-tarifs/detail/forfait-navigo-mois)) (checked 14/10/2026).

### [Office Ergonomics & Standing Desk Height Calculator](https://kristools.com/calculator/standing-desk-height-calculator)

**The tool's formulas**

- H = height + sole (0 to 6 cm depending on footwear).
- Seated desk = 0.38 × H + 3; standing desk = 0.63 × H − 2; seat = 0.25 × H + 1.
- Standing eye height = 0.93 × H, shown as a guide for the top of the screen.
- Eye-to-screen distance = diagonal in inches × 2.54 × 1.2, at least 50 cm.Results are rounded to the centimetre. The coefficients are average body proportions, not values from the standards' tables.

**Sources and dates:** [INRS, screen work](https://www.inrs.fr/risques/travail-ecran/prevention-risques.html) (updated 11/06/2025); 650-1,250 mm range for a sit-stand desk, standard EN 527-1 (August 2011) as quoted in [INRS brochure ED 6538](https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6538.pdf); [INRS, sedentary postures](https://www.inrs.fr/risques/postures-sedentaires/prevention-risques.html) (updated 07/11/2023); the BIFMA G1-2013 reference has been revised into standard [ANSI/BIFMA X10.1-2024](https://www.bifma.org/news/703657/BIFMA-Ultimate-Test-for-Fit-for-Furniture-Dimensions-and-Adjustment-Ranges.htm) (checked 14/10/2026).

### [PDF File Size Calculator: Dimensions, DPI and Bleed](https://kristools.com/calculator/pdf-file-size-calculator)

**Calculation**

- Final size = format + 2 × bleed if the option is ticked (3 mm on each side by default).
- Pixels = size in mm ÷ 25.4 × DPI, rounded.
- Raw weight = pixels × bytes per pixel × pages (4 for CMYK, 3 for RGB, 1 for greyscale, 0.125 for 1-bit line art), in MB of 1,048,576 bytes.
- Estimated weight = raw weight × 5.5% for standard compression, × 2% for high compression, × 100% uncompressed, with a minimum of 0.08 MB per page.

**Sources and dates:** A sizes per [ISO 216:2007](https://www.iso.org/standard/36631.html); US Letter (8.5 × 11 in), Legal (8.5 × 14) and Tabloid (11 × 17); Gmail attachment limit of 25 MB for personal accounts, with Google Workspace accounts following the limit set by their administrator ([Gmail Help](https://support.google.com/mail/answer/6584), checked 14/10/2026).

### [Office Team Lunch Bill, Tip & Delivery Fee Splitter](https://kristools.com/calculator/team-lunch-bill)

**Formula**

- Common pool = shared costs + tip − discount (never negative).
- Common share = pool ÷ number of colleagues ticking share costs (every colleague if nobody ticks it).
- Owed per person = individual dishes + common share (if ticked).
- Left to pay = owed − (number of vouchers × face value, at most €25 a day), at least 0.

**Sources and dates:** French meal vouchers (titres-restaurant): €25 daily spending cap ([Labour Code, articles R3262-1 onwards](https://www.legifrance.gouv.fr/codes/id/LEGISCTA000018533534), including R3262-10), no change given on paper vouchers, exact debit on cards, non-ready-to-eat food accepted until 31 December 2026 ([Service Public, page F21059](https://www.service-public.gouv.fr/particuliers/vosdroits/F21059), checked 08/07/2026; verified 14/10/2026).

### [Office Ventilation Calculator: Air Change Rate and CO2](https://kristools.com/calculator/office-ventilation-calculator)

**Sources and dates:** article [R4222-6](https://code.travail.gouv.fr/code-du-travail/r4222-6) of the French Labour Code, minimum fresh-air flow per occupant, created by decree no. [2008-244](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000018254394/) of 7 March 2008, in force since 1 May 2008. 800 ppm benchmark: [opinion of France's High Council for Public Health of 28 April 2021](https://www.hcsp.fr/explore.cgi/avisrapportsdomaine?clefr=1009) on venues open to the public, issued during the Covid-19 epidemic (checked 14/10/2026).

### [Business Days Calculator: Holidays and Project Deadlines](https://kristools.com/calculator/business-days-calculator)

**Calculation**

- Working days to schedule = (work days × (1 + margin)) ÷ FTE, rounded up.
- The start day counts if it is a working day; the tool then moves forward day by day, skipping weekends and public holidays.
- Holidays are computed for every year the project spans: 1 January, Easter Monday, 1 May, 8 May, Ascension Day, Whit Monday, 14 July, 15 August, 1 November, 11 November, 25 December. Easter is found with the Meeus algorithm and the movable holidays follow from it (+1, +39 and +50 days).
- The whole calculation uses your device's local date.

**Sources and dates:** the 11 statutory holidays in the French Labour Code (Articles [L3133-1](https://code.travail.gouv.fr/code-du-travail/l3133-1) et seq.); 2026 dates from [Service-Public.fr](https://www.service-public.gouv.fr/particuliers/vosdroits/F2405), page checked on 1 January 2026 (Easter Monday 6 April, Ascension 14 May, Whit Monday 25 May) (checked 14/10/2026).

### [Document Scanning DPI Resolution & OCR Storage Estimator](https://kristools.com/calculator/document-scanning-dpi)

**What French tax rules require**
For a scanned paper invoice to replace the original in France, the copy must reproduce the document identically: colours kept when they carry meaning (stamp, signature, annotation), no image processing, lossless compression only. A black-and-white scan or a lossy one (JBIG2 or JPEG in lossy mode) may therefore fall short. The recommendation shown under the result ("300 DPI black and white or grayscale", lossless compression) is common practice, not a requirement of that text.

**Sources and dates:** article [A102 B-2](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000034311685) of the French Livre des procédures fiscales, created by the order of 22 March 2017, version in force since 31 March 2017. S3 Standard price of $0.023 per GB-month (US East, first 50 TB): indicative value, not verified on [AWS's pricing page](https://aws.amazon.com/s3/pricing/) (checked 14/10/2026).

### [Next public holiday countdown: 2026 list and bridge days](https://kristools.com/calculator/next-public-holiday)

**Sources and dates:** [Service-public.fr, public holidays and bridge days in France](https://www.service-public.fr/particuliers/vosdroits/F2405); [GOV.UK, UK bank holidays](https://www.gov.uk/bank-holidays); [OPM, Federal Holidays](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/) (checked 15/10/2026)

### [Merge PDF: split, extract and rotate pages, JPG to PDF](https://kristools.com/calculator/merge-pdf)

**Method**
Each PDF you add is read by PDF.js, which draws one thumbnail per page. On export, pdf-lib loads each source file once and copies all the pages it needs in a single copyPages call, so shared fonts and images are not duplicated. A PDF page rotation is a multiple of 90° and it is absolute: the tool adds your rotation to the one the page already had, so a page saved at 90° and turned right once comes out at 180°. A JPEG or PNG photo becomes an A4 page, landscape if it is wider than tall, centred with a 1 cm margin, or a page the size of the image (1 pixel per point). A JPEG whose EXIF orientation is not 1 is first redrawn the right way up.

**Sources and dates:** [pdf-lib (MIT licence), copying pages and JPEG/PNG images](https://github.com/Hopding/pdf-lib); [pdf-lib, PDFPage.setRotation and getRotation](https://pdf-lib.js.org/docs/api/classes/pdfpage); [pdf-lib, PageSizes (A4)](https://pdf-lib.js.org/docs/api/); [Mozilla PDF.js (Apache 2.0 licence)](https://github.com/mozilla/pdf.js) (checked on 28/11/2026).

### [Age calculator by date of birth: years, months and days](https://kristools.com/calculator/age-calculator)

**Method**
The tool finds the last monthly anniversary reached: the same day of the month as the birth, on or before the reference date. The number of elapsed months gives the years (divided by 12) and the remaining months; the days run from that monthly anniversary to the reference date. Total days is the difference between the two dates in calendar days; weeks are that total divided by 7 and hours that total times 24.

**Sources and dates:** [NIST, Time and Frequency from A to Z, “Leap Year”](https://www.nist.gov/pml/time-and-frequency-division/popular-links/time-frequency-z/time-and-frequency-z-l) (checked 28/11/2026)

### [Keyboard shortcuts for symbols: Alt codes, Mac, Word, Excel](https://kristools.com/calculator/keyboard-shortcuts-symbols)

**Sources and dates:** [Microsoft, ASCII and Unicode symbols](https://support.microsoft.com/en-us/office/insert-ascii-or-unicode-latin-based-symbols-and-characters-d13f58d3-7bcb-44a7-a4d5-972ee12e50e0); [Microsoft, Word shortcuts](https://support.microsoft.com/en-us/office/keyboard-shortcuts-in-word-95ef89dd-7142-4b50-afb2-f762f663ceb2); [Microsoft, Excel shortcuts](https://support.microsoft.com/en-us/office/keyboard-shortcuts-in-excel-1798d9d5-842a-42b8-9c99-9b7213f0040f); [Apple, Mac keyboard shortcuts](https://support.apple.com/en-us/102650); [GNOME, special characters](https://help.gnome.org/users/gnome-help/stable/tips-specialchars.html.en); also read: Apple, “Enter characters with accent marks”, and Microsoft, Windows shortcuts (checked on 28/11/2026).

## Kitchen and pets (8 tools)

### [Dog Age Calculator: Dog and Cat Years to Human Years](https://kristools.com/calculator/dog-age-calculator)

**Sources and dates:** National Human Genome Research Institute press release of 9 July 2020 on the Wang et al. study ([NHGRI, Researchers reframe dog-to-human aging comparisons](https://www.genome.gov/news/news-release/nhgri-researchers-reframe-dog-to-human-aging-comparisons)); 15/9 then 4-8 years per year chart: indicative value, not verified (checked on 14/10/2026)

### [Cups to Grams Converter, °F to °C and Cake Pan Calculator](https://kristools.com/calculator/cups-to-grams-converter)

**The three calculations**

- **Ingredient**: the amount you enter is first converted to grams using the weight of one cup for each of the 15 ingredients (flour 125 g, almond flour 96 g, powdered sugar 120 g, honey 340 g, milk 245 g…). The tool then derives cups, tablespoons (1/16 cup), teaspoons (1/48), millilitres (1 cup = 240 ml) and weight ounces (1 oz = 28.35 g).

- **Pan**: round area = π × (diameter/2)², square = side², rectangular = length × width; factor = new pan area ÷ recipe pan area. Pan height is not taken into account.

- **Oven**: °F = °C × 9/5 + 32 and French thermostat = °C ÷ 30, rounded; British gas mark: 1 at 275 °F, then one step every 25 °F (4 = 350 °F), with ½ and ¼ below.

**Sources and dates:** [NIST, Metric Kitchen: cooking measurement equivalencies](https://www.nist.gov/pml/owm/metric-si/metric-kitchen/metric-kitchen-cooking-measurement-equivalencies) (1 cup ≈ 240 ml, 1 tablespoon = 15 ml, 1 teaspoon = 5 ml; page updated 29/04/2026). Cup weights per ingredient: common average values, indicative (checked 14/10/2026)

### [Unit Price Calculator: Compare Grocery Sizes and Deals](https://kristools.com/calculator/unit-price-calculator)

**What the tool calculates**

- Price paid after the offer: straight discount = price × (1 − discount); “second at −X%” = odd items at full price, every second item discounted; “buy 2 get 1 free” = you pay for 2 items in each group of 3, leftover items at full price.
- Quantity converted to kg, litres or pieces (1 oz = 28.3495 g, 1 lb = 453.592 g), then unit price = price paid ÷ quantity. The tool also shows the price per 100 g or 100 cl, except for items sold by the piece.
- Only items of the same kind as the first one (weight, volume or pieces) are ranked: the cheapest per unit wins, the others show how much dearer they are in %, and “max savings” compares the dearest with the cheapest. An item of another kind is marked “not compared”.

**Sources and dates:** in France, unit pricing per kilo or litre of pre-packed goods is required by the [order of 16 November 1999](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000000212306); an advertised price cut must be based on the lowest price of the previous 30 days ([French Consumer Code, art. L112-1-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044549592), in force since 28/05/2022, transposing Directive (EU) 2019/2161); a smaller pack with a higher unit price must be flagged for two months ([order of 16 April 2024](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049502248), in force 01/07/2024) (checked 14/10/2026).

### [Pet Food Calculator: Daily Portion and Calories (Dog, Cat)](https://kristools.com/calculator/pet-food-calculator)

**Sources and dates:** [FEDIAF, Nutritional Guidelines for Complete and Complementary Pet Food for Cats and Dogs, September 2025 edition](https://europeanpetfood.org/wp-content/uploads/2025/09/FEDIAF-Nutritional-Guidelines_2025.pdf), tables VII-6, VII-7, VII-9 and VII-10 (energy values unchanged from July 2024) (checked 14/10/2026).

### [Pet Food Analysis by Barcode: Dog and Cat Carb Estimate](https://kristools.com/calculator/pet-food-analysis)

**Sources and dates:** [Open Pet Food Facts data](https://world.openpetfoodfacts.org/data) under the ODbL licence, queried live; [Regulation (EC) No 767/2009](https://eur-lex.europa.eu/eli/reg/2009/767/oj) on the labelling of feed (mandatory analytical constituents: Annex VII; moisture to be declared above 14%: Annex I, point 6) (checked on 14/10/2026)

### [Aquarium volume calculator: net gallons, weight and heater](https://kristools.com/calculator/aquarium-volume-calculator)

**Method**

- Inside: each wall moves in by the glass thickness e, the bottom too; the inside height is H − e.
- Corner tank: a quarter circle of radius R with the right angle against the wall. Bow front: a circular arc with chord L and bow depth B, the inner face having radius r − e.
- Net water = inside area × (water height − substrate) − decor volume.
- Weight: glass at 2.5 kg/L (2,500 kg/m³), water at 1 kg/L, substrate at its bulk density.

**Sources and dates:** [NIST Handbook 44, Appendix C (US gallon = 231 in³ = 3.785411784 L)](https://www.nist.gov/document/2026-nist-handbook-44-appendix-c); [AGC, Planibel technical data sheet 11/2024 (EN 572-1 glass, 2,500 kg/m³)](https://www.agc-yourglass.com/sites/default/files/2024-12/TDS_Planibel_1224_EN.pdf) (checked on 29/10/2026)

### [Smoking time calculator: brisket, pork, turkey, safe temps](https://kristools.com/calculator/smoking-time-calculator)

**Method**

- Cook time = weight × time per pound (or per kilo); start = serving time − cook time − margin − rest.
- Smoker air between 225 and 300 °F (107 to 149 °C), tracked with one thermometer in the chamber and a probe in the meat (USDA FSIS).
- Turkey of 8 to 12 lb: 20 to 30 minutes per pound in a smoker according to FSIS. Times for other meats are indicative ballpark values, not verified against an official source, and can be changed in the tool.

**Sources and dates:** [USDA FSIS, Safe Minimum Internal Temperature Chart](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart); [USDA FSIS, Smoking Meat and Poultry](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/smoking-meat-and-poultry); [USDA FSIS, Turkey: Alternate Routes to the Table](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/poultry/turkey-alternate-routes-table) (checked on 29/10/2026)

### [Sourdough hydration calculator with baker's percentages](https://kristools.com/calculator/sourdough-hydration-calculator)

**Method**

- Starter flour = starter ÷ (1 + starter hydration ÷ 100); starter water = starter − its flour.
- Total flour = mixed flour + starter flour; total water = added water + starter water.
- Hydration = total water ÷ total flour × 100; salt % and starter % use the same total flour.
- The other way round, total flour = dough weight ÷ (1 + hydration + salt), as fractions.

**Sources and dates:** [King Arthur Baking, Baker's Percentage](https://www.kingarthurbaking.com/pro/reference/bakers-percentage) (checked on 29/10/2026)

## Developers and security (22 tools)

### [SQL Formatter: Beautify and Indent SQL Queries](https://kristools.com/calculator/sql-formatter)

**Sources and dates:** sql-formatter library version 15.8.2 installed in the project (declared dependency ^15.3.0), whose documentation flags the identifier case option as experimental (checked 14/10/2026).

### [Base64 Encoder and Decoder: Convert Text to Base64](https://kristools.com/calculator/base64-encoder-and-decoder)

**How it works**
Bytes are read in 24-bit chunks split into four 6-bit blocks; each block, from 0 to 63, maps to one character of the alphabet A-Z, a-z, 0-9, + and /. When the last chunk is incomplete, one or two = signs pad the output. Encoded length = 4 × ceiling(number of bytes ÷ 3).

**Sources and dates:** alphabet and padding defined by [IETF RFC 4648](https://www.rfc-editor.org/rfc/rfc4648) (October 2006); btoa and atob functions specified by the [WHATWG HTML Standard](https://html.spec.whatwg.org/multipage/webappapis.html#atob) (checked 14/10/2026).

### [UUID Generator: Create Up to 100 Random UUID v4 at Once](https://kristools.com/calculator/uuid-generator)

**Sources and dates:** [RFC 9562](https://www.rfc-editor.org/info/rfc9562) "Universally Unique IDentifiers (UUIDs)", IETF, May 2024, which obsoletes RFC 4122; Web Crypto specification of randomUUID() (checked 14/10/2026).

### [Cron Expression Generator with Plain-English Meaning](https://kristools.com/calculator/cron-expression-generator)

**Cron rules applied**

- When both day of month and day of week are set, the job fires as soon as either matches: from 14/10/2026 at 10:00, 30 4 1,15 * 5 gives 15 October, Fridays 16, 23 and 30 October, then 1 November, at 4:30.
- */n counts from the start of the field: */2 in day of month keeps days 1, 3, 5…, */3 in month gives January, April, July and October.
- 7 also means Sunday; three-letter names (MON, JAN), ranges with steps (1-9/2) and lists containing a range (1-3,5) are recognised.Six-field formats (seconds, Quartz) are not accepted.

**Sources and dates:** [crontab(5) manual page](https://man7.org/linux/man-pages/man5/crontab.5.html) (Vixie cron and cronie): 0 or 7 = Sunday, a job runs when either day of month or day of week matches, steps and three-letter names (checked on 14/10/2026).

### [LLM Token Counter and API Cost Estimator](https://kristools.com/calculator/llm-token-counter)

**Formulas**

- Tokens = max(word count; ceiling of characters ÷ 3.9 + 0.3 × symbols + 0.8 × non-ASCII characters). Counted symbols are braces, brackets, parentheses, comparison signs, code punctuation, quotes and the hash sign.
- Prompt cost ($) = tokens ÷ 1,000,000 × input price per million.
- Cost of a same-length reply ($) = tokens ÷ 1,000,000 × output price per million, shown under the prompt cost; below $0.0001 both read "< $0.0001".
- Context usage = tokens ÷ the model's context window.

**Sources and dates:** OpenAI model pages ([GPT-4o: $2.50 / $10](https://developers.openai.com/api/docs/models/gpt-4o), [GPT-4o mini: $0.15 / $0.60](https://developers.openai.com/api/docs/models/gpt-4o-mini) per million tokens); Anthropic "[Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)" page; Gemini API "[Gemini deprecations](https://ai.google.dev/gemini-api/docs/deprecations)" page and [release notes](https://ai.google.dev/gemini-api/docs/changelog) (checked 14/10/2026).

### [Hash Generator: SHA-256, SHA-512, SHA-1 and MD5](https://kristools.com/calculator/hash-generator)

**How it works**

- SHA-256, SHA-512 and SHA-1: crypto.subtle.digest on the UTF-8 bytes of the text, output in lowercase hex (uppercase optional).
- MD5: a JavaScript implementation bundled with the page.
- Check: the pasted hash is trimmed, compared case-insensitively with the four results, and the matching algorithm is named.
- Only text is hashed; to verify a downloaded file, use sha256sum or Get-FileHash.

**Sources and dates:** [NIST FIPS 180-4](https://csrc.nist.gov/pubs/fips/180-4/upd1/final) (Secure Hash Standard, August 2015); [NIST announcement of 15 December 2022](https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm) phasing out SHA-1 by 31 December 2030; [RFC 6151](https://www.rfc-editor.org/rfc/rfc6151) (March 2011) on MD5 weaknesses (checked 14/10/2026).

### [Encryption Key Strength Checker: RSA, ECC and AES](https://kristools.com/calculator/encryption-key-strength-checker)

**Sources and dates:** [NIST SP 800-57 Part 1 Rev. 5](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final), Table 2 of comparable strengths, published May 2020; [FIPS 203 (ML-KEM)](https://csrc.nist.gov/pubs/fips/203/final) and [FIPS 204 (ML-DSA)](https://csrc.nist.gov/pubs/fips/204/final), published 13 August 2024; [NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/ipd), initial public draft of 12 November 2024, still not finalised, which proposes deprecating 112-bit RSA and ECC after 2030 and disallowing RSA and ECC of every size after 2035 (checked 14/10/2026).

### [DDoS Attack Cost Estimator for Your Cloud Bill](https://kristools.com/calculator/ddos-attack-cost-estimator)

**Formulas**

- Requests = requests per second × duration in hours × 3,600.
- Outbound volume (GB) = requests × response size in KB ÷ 1,048,576.
- Bill = requests ÷ 1,000,000 × price per million + GB × price per GB, after deducting the monthly included allowances (Vercel Pro: 10 million requests and 1 TB; CloudFront: 1 TB). Amounts are in US dollars, the currency of the price lists.

**Sources and dates:** [Vercel pricing](https://vercel.com/pricing) (from $2 per million requests and $0.15 per GB beyond included usage); [Amazon API Gateway pricing](https://aws.amazon.com/api-gateway/pricing/) (HTTP APIs $1.00 per million, REST APIs $3.50); [CloudFront pay-as-you-go pricing](https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/) ($0.085 per GB up to 10 TB in the US and Europe); [Cloudflare DDoS page](https://www.cloudflare.com/ddos/) (attack traffic absorbed at no extra cost). Price lists checked 14/10/2026.

### [HTTP Security Headers Generator: CSP, HSTS and More](https://kristools.com/calculator/http-security-headers-generator)

**Generated headers**
HeaderGenerated valueEffectStrict-Transport-Securitymax-age=31536000; includeSubDomains; preloadHTTPS enforced for 1 year (31,536,000 s), subdomains includedContent-Security-Policydefault-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:;allowed sources for scripts, styles and imagesX-Frame-OptionsDENY or SAMEORIGINclickjacking protectionX-Content-Type-Optionsnosniffno MIME type sniffingReferrer-Policystrict-origin-when-cross-originonly the origin is sent to other sitesPermissions-Policycamera=(), microphone=(), geolocation=()camera, microphone and geolocation disabled

**Sources and dates:** [RFC 6797, HSTS (November 2012)](https://www.rfc-editor.org/rfc/rfc6797); [hstspreload.org requirements](https://hstspreload.org/); [OWASP Secure Headers reference list](https://raw.githubusercontent.com/OWASP/www-project-secure-headers/master/ci/headers_add.json) (04/10/2026); MDN, [X-Frame-Options](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options) and [Referrer-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy) (checked 14/10/2026).

### [Website Carbon Footprint & Page Carbon Rating CO2 Estimator](https://kristools.com/calculator/website-carbon-footprint)

**The calculation**

- Transferred weight = total weight × (1 − share of returning visitors × 0.75): the tool assumes a returning visitor reloads 25% of the page thanks to caching.
- Energy (kWh) = weight in GB (1 GB = 1,024³ bytes) × 0.81.
- CO₂ (g) = energy × 442, or × 210 when hosting is marked as green.
- Yearly = CO₂ per visit × monthly page views × 12.
- Grade: A+ ≤ 0.095 g, A ≤ 0.186 g, B ≤ 0.341 g, C ≤ 0.493 g, D ≤ 0.656 g, E ≤ 0.846 g, F above.

**Sources and dates:** [Sustainable Web Design, Estimating Digital Emissions (version 4)](https://sustainablewebdesign.org/estimating-digital-emissions/); [Sustainable Web Design, Digital Carbon Ratings](https://sustainablewebdesign.org/digital-carbon-ratings/); the tool uses version 3 factors (checked 10/14/2026); grade scale: [Green Web Foundation, CO2.js, SWDMV3_RATINGS](https://github.com/thegreenwebfoundation/co2.js/blob/main/src/constants/index.js) (checked 10/15/2026).

### [Unix Timestamp Converter: Epoch to Date, UTC and Local Time](https://kristools.com/calculator/unix-timestamp-converter)

**Sources and dates:** definition of “seconds since the Epoch”, [POSIX, IEEE Std 1003.1-2024, section 4.19](https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap04.html) (each day counts as 86,400 seconds). (checked 14/10/2026)

### [Smart JSON Diff & Structural Comparison Tool](https://kristools.com/calculator/json-diff)

**The method**

- Each text is read with the browser's standard JSON parser. On a syntax error (trailing comma, single quotes, comment) the error message is shown and no comparison runs.
- Objects are compared over the union of their keys: a key found only on the left is “removed”, only on the right “added”. Values present on both sides are compared recursively.
- Two different simple values give “modified”; a number that became a string (1 and "1") gives “type changed”.
- Arrays are treated as indexed objects: the path tags.3 means the 4th element.

**Sources and dates:** JSON is defined by [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259) (December 2017), whose section 6 limits integer interoperability to the range ±(2⁵³ − 1) (checked 14/10/2026).

### [IP Subnet Calculator: IPv4 CIDR Mask, Host Range, Wildcard](https://kristools.com/calculator/ip-subnet-calculator)

**Method**

- Mask = n bits set to 1 followed by 32 − n zeros; wildcard mask = its inverse.
- Network = IP AND mask; broadcast = network OR wildcard.
- Usable hosts = 2^(32−n) − 2 up to /30; 2 for a /31 (point-to-point link, RFC 3021); 1 for a /32.

**Sources and dates:** [RFC 4632 on CIDR](https://www.rfc-editor.org/rfc/rfc4632.html) (August 2006), [RFC 1918 on private addressing](https://www.rfc-editor.org/rfc/rfc1918.html) (February 1996), [RFC 3021 on /31 prefixes](https://www.rfc-editor.org/rfc/rfc3021.html) (December 2000), RFC 3927 for 169.254.0.0/16 (May 2005), RFC 6598 for 100.64.0.0/10 (April 2012), as listed in the [IANA IPv4 special-purpose address registry](https://www.iana.org/assignments/iana-ipv4-special-registry/iana-ipv4-special-registry.xhtml) updated on 9 October 2025 (checked 14/10/2026).

### [JSON to TypeScript Interface Converter (Online)](https://kristools.com/calculator/json-to-typescript)

**Rules applied**

- **Arrays**: union of the element types, for example **(number | string)[]**; an empty array gives **unknown[]**.
- **null**: added as a union (**string | null**).
- **Keys**: a key that is not a valid identifier (**user-name**) is quoted.
- **Objects in an array**: merged into a single interface; fields missing from some elements become optional.
- **Options**: interface or type, export, readonly properties.

**Sources and dates:** the JSON format is defined by [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259) (December 2017, which replaces RFC 7159) and by the [ECMA-404](https://ecma-international.org/publications-and-standards/standards/ecma-404/) standard; a JSON text can be any value, not only an object or an array. The generated code uses the unknown type, available from TypeScript 3.0 (2018, from memory, not rechecked), as well as the optional (?) and readonly modifiers (checked on 14/10/2026)

### [CSS browser compatibility: Chrome, Safari, Firefox, Edge](https://kristools.com/calculator/css-browser-compatibility)

**Sources and dates:** [caniuse data repository (fulldata-json)](https://github.com/Fyrd/caniuse), [CC BY 4.0 license of the caniuse data](https://github.com/Fyrd/caniuse/blob/main/LICENSE), file updated on 13/10/2026 (checked on 14/10/2026).

### [jsDelivr CDN link for an npm package: copy the script tag](https://kristools.com/calculator/jsdelivr-cdn-link)

**Sources and dates:** [jsDelivr data API documentation](https://www.jsdelivr.com/docs/data.jsdelivr.com), data read live (checked on 14/10/2026).

### [PyPI package version lookup: Python version, dependencies](https://kristools.com/calculator/pypi-package-version)

**Sources and dates:** [PyPI JSON API documentation](https://docs.pypi.org/api/json/), data read live (checked on 14/10/2026).

### [WordPress plugin checker: last update, PHP version, rating](https://kristools.com/calculator/wordpress-plugin-checker)

**Sources and dates:** [WordPress.org, how your readme.txt works](https://developer.wordpress.org/plugins/wordpress-org/how-your-readme-txt-works/), [Plugin developer FAQ (closed plugins)](https://developer.wordpress.org/plugins/wordpress-org/plugin-developer-faq/), data read live (checked on 14/10/2026).

### [HTTP status codes list: every 1xx to 5xx code explained](https://kristools.com/calculator/http-status-codes-list)

**Sources and dates:** [RFC 9110, HTTP Semantics, section 15](https://www.rfc-editor.org/rfc/rfc9110); [IANA HTTP Status Code Registry](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml); [RFC 6585 (428, 429, 431, 511)](https://www.rfc-editor.org/rfc/rfc6585) (checked 14/10/2026)

### [Hacker News top stories today: points and comments, live](https://kristools.com/calculator/hacker-news-top-stories)

**Sources and dates:** [Algolia Hacker News Search API](https://hn.algolia.com/api), an index updated continuously; [official Hacker News API documentation](https://github.com/HackerNews/API) (checked 14/10/2026)

### [GitHub profile stats: stars, repos, followers and languages](https://kristools.com/calculator/github-profile-stats)

**How the figures are calculated**

- **Stars received**: sum of the stargazers_count field over repositories that are not forks.
- **Main languages**: each original repository counts once, for the language GitHub assigns based on the largest share of its code. This is not a line count: a 50-line repository weighs as much as a 50,000-line project.
- **Most starred repositories**: the top 5 original repositories by star count.

**Sources and dates:** [GitHub documentation, REST endpoints for users](https://docs.github.com/en/rest/users/users); [GitHub documentation, rate limits for the REST API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) (checked 14/10/2026)

### [Package vulnerability check: npm, PyPI, Maven CVEs and fixes](https://kristools.com/calculator/package-vulnerability-check)

**Sources and dates:** [OSV API documentation (POST /v1/query)](https://google.github.io/osv.dev/post-v1-query/), [OSV format (OpenSSF)](https://ossf.github.io/osv-schema/), data read live (checked on 14/10/2026).

## Music, photo and design (23 tools)

### [Color Converter: HEX, RGB, HSL and CMYK with Contrast](https://kristools.com/calculator/color-converter)

**Sources and dates:** 4.5:1 and 7:1 thresholds (success criteria 1.4.3 and 1.4.6) and the relative luminance definition from [Web Content Accessibility Guidelines (WCAG) 2.2, W3C Recommendation of 12/12/2024](https://www.w3.org/TR/WCAG22/) (checked 14/10/2026).

### [Audio File Size Calculator for WAV and MP3](https://kristools.com/calculator/audio-file-size-calculator)

**Formulas used**

- **WAV / AIFF**: PCM bitrate (bits/s) = sample rate × bits × channels; size (bytes) = bitrate × seconds ÷ 8.
- **MP3 / AAC**: constant bitrate set in its own field, 320 kbps by default; size (bytes) = kbps × 1,000 × seconds ÷ 8 (here a kilo is 1,000).
- **FLAC**: 55% of the WAV size, an average compression ratio fixed by the tool.
- Sizes are converted to binary MB and GB: 1 MB = 1,024 × 1,024 bytes, 1 GB = 1,024 MB. The KB/s data rate also divides by 1,024.

**Sources (read on November 9, 2026):** [YouTube, recommended upload encoding settings](https://support.google.com/youtube/answer/1722171?hl=en); [Vimeo, compression guidelines](https://help.vimeo.com/hc/en-us/articles/12426043233169-Video-and-audio-compression-guidelines); [Apple Podcasts, audio requirements](https://podcasters.apple.com/support/893-audio-requirements); [ACX, audio submission requirements](https://help.acx.com/s/article/acx-audio-submission-requirements) (updated April 15, 2026); [Meta, Reels specifications of the Instagram API](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media).

### [CSS clamp() Fluid Typography Generator](https://kristools.com/calculator/fluid-typography-generator)

**The formula**

- Slope m = (max size − min size) ÷ (max viewport − min viewport), in px per px.
- Intercept b = min size − m × min viewport, in px.
- Preferred value = b ÷ 16 rem + m × 100 vw (1 vw = 1% of the window width).
- Bounds: min size ÷ 16 and max size ÷ 16 in rem; in px mode, values stay in pixels.

**Sources and dates:** [W3C, WCAG 2.2, success criterion 1.4.4 Resize Text](https://www.w3.org/TR/WCAG22/), Recommendation of 12 December 2024 (checked 10/14/2026).

### [AI Prompt Generator: Structured Text and Image Prompts](https://kristools.com/calculator/ai-prompt-optimizer)

**Formulas**

- Estimated tokens = prompt character count ÷ 4, rounded up.
- Input cost ($) = tokens ÷ 1,000 × the selected model's price per 1,000 tokens.Prices coded in the tool, per million input tokens: Gemini Flash $0.10, Gemini 1.5 Pro $1.25, GPT-4o $2.50, Claude 3.5 Sonnet $3.00.

**Sources and dates:** as of 14/10/2026, [OpenAI's official price list](https://developers.openai.com/api/docs/pricing) still shows $2.50 per million input tokens for GPT-4o. Gemini 1.5 and Claude 3.5 Sonnet no longer appear on the [Gemini API price list](https://ai.google.dev/gemini-api/docs/pricing) or on [Anthropic's price list](https://platform.claude.com/docs/en/about-claude/pricing): the tool's prices for those models are historical and only give an order of magnitude (checked on 14/10/2026).

### [US Golden Hour Calculator: Blue Hour and Sun Path](https://kristools.com/calculator/us-golden-hour-calculator)

**The calculation**

- Sun position (NOAA equations): declination δ and equation of time, computed at noon for the day of the year.
- Solar noon in clock time = 12:00 − (4 min × longitude + equation of time) + the city's UTC offset on that date, daylight saving time included.
- Elevation: sin h = sin φ sin δ + cos φ cos δ cos H, with H = (hour − solar noon) × 15° and φ the latitude; the chart plots it every 30 minutes.
- Sunrise and sunset: the moments the centre of the sun crosses −0.833° (atmospheric refraction and the disc's half-diameter).
- Golden hour: sun between −4° and +6°, morning and evening; evening blue hour: from −4° to −6°. These bounds are a photographers' convention rather than a standard; the same band is shaded on the chart.
- Shadow: subject height ÷ tan 6°, i.e. 9.5 times its height.

**Sources and dates:** [NOAA Global Monitoring Laboratory, Solar Calculator](https://gml.noaa.gov/grad/solcalc/) and its equations, used to check the example (checked 10/14/2026).

### [Accessible Color Palette Generator: WCAG AA/AAA, Tailwind](https://kristools.com/calculator/accessible-color-palette-generator)

**Method**

- The base colour is converted to HSL (hue, saturation and lightness keep their decimals; only the RGB result is rounded). Each harmony sets 5 colours: in complementary mode, surface (same hue, 95% lightness), primary (lightness kept between 35 and 65%), accent (hue + 180°, 50% lightness), dark neutral (15% saturation, 20% lightness) and a soft accent tint (92%).
- WCAG relative luminance: each sRGB channel c = value ÷ 255 is linearised (c ÷ 12.92 if c ≤ 0.04045, otherwise ((c + 0.055) ÷ 1.055)2.4), then L = 0.2126 R + 0.7152 G + 0.0722 B.
- Contrast = (lighter L + 0.05) ÷ (darker L + 0.05).

**Sources and dates:** [W3C, WCAG 2.2 (criteria 1.4.3, 1.4.6 and 1.4.11, glossary "relative luminance")](https://www.w3.org/TR/WCAG22/), Recommendation of 12 December 2024; linearisation threshold 0.04045 (0.03928 before May 2021, no effect on 8-bit values) (checked 10/14/2026).

### [PPI Calculator: Screen Size, TV Viewing Distance and FOV](https://kristools.com/calculator/ppi-calculator)

**Formulas**

- Width = diagonal × w ÷ √(w² + h²) and height = diagonal × h ÷ √(w² + h²), where w:h is the aspect ratio (16:9, 21:9, 32:9, 16:10 or 4:3).

- PPI = √(horizontal pixels² + vertical pixels²) ÷ diagonal; dot pitch (mm) = 25.4 ÷ PPI.

- "Cinema" distance = width ÷ (2 × tan 20°) = width × 1.3737; "standard" distance = width ÷ (2 × tan 15°) = width × 1.866.

- Displayed acuity limit = height ÷ (1,080 × tan 1 arcminute) ≈ 3.18 × screen height, the distance at which a 1080p pixel covers only one arcminute.

**Sources and dates:** [THX, "What size TV should I buy for my living room?"](https://www.thx.com/questions/what-size-tv-should-i-buy-for-my-living-room/) (distance × 0.835 rule, article dated 28/05/2020); [SMPTE EG 18-1994, Design of Effective Cine Theaters](https://pub.smpte.org/doc/eg18/19940325-pub/eg0018-1994_withdrawn2003.pdf) (screen filling about 30° of the horizontal field; withdrawn 26/03/2003) (checked 14/10/2026)

### [Smooth Box Shadow Generator (Layered CSS Shadows)](https://kristools.com/calculator/box-shadow-generator)

**Formula**
For layer i out of N, with f = i / N and p = curve(f): vertical offset = distance × p, blur = final blur × p, opacity = total opacity / N. The curve is f (linear), f² (ease-in) or 1 − (1 − f)² (ease-out).

**Sources and dates:** the CSS [box-shadow](https://www.w3.org/TR/css-backgrounds-3/#box-shadow) property accepts several comma-separated shadows, which is the basis of the effect. The split of offsets, blurs and opacity across layers follows the tool's own method (linear, ease-in, ease-out curves), not a standard: it is an indicative aesthetic setting, not a sourced value. The Tailwind shadow-[…] syntax with underscores in place of spaces is [Tailwind CSS](https://tailwindcss.com/docs/adding-custom-styles#using-arbitrary-values)'s arbitrary-value notation (checked on 14/10/2026)

### [Glassmorphism CSS Generator (backdrop-filter, Tailwind)](https://kristools.com/calculator/glassmorphism-css-generator)

**Sources and dates:** [WCAG 2.2](https://www.w3.org/TR/WCAG22/), W3C Recommendation published on 5 October 2023 (consolidated version of 12 December 2024 checked): success criterion 1.4.3 (level AA), contrast of at least 4.5:1 for text, 3:1 for large text (18 point, or 14 point bold); criterion 1.4.11, 3:1 for interface components. backdrop-filter support: Chrome 76, Edge 79, Firefox 103, Safari 9 with the -webkit- prefix and unprefixed since Safari 18; [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter) rates it "Baseline 2024, newly available" since September 2024. Version numbers come from web.dev and should be cross-checked with MDN and caniuse (checked on 14/10/2026)

### [Image Color Palette Generator: Extract Colors (HEX, RGB)](https://kristools.com/calculator/image-color-palette-generator)

**Sources and dates:** the median cut algorithm was described by Paul Heckbert in "[Color Image Quantization for Frame Buffer Display](https://doi.org/10.1145/965145.801294)", ACM SIGGRAPH Computer Graphics, vol. 16, no. 3, July 1982, pp. 297-307. The tool applies a simple variant (the most populated group is split at the median pixel of its widest channel). The RGB to HSL formulas are the classic conversion formulas, with values rounded to integers (checked on 14/10/2026)

### [BPM to MS Calculator: Delay, Reverb and Pre-Delay](https://kristools.com/calculator/bpm-to-ms-calculator)

**Formulas**
Quarter note (ms) = 60,000 ÷ BPM. Whole note = 4 beats, half = 2, eighth = 0.5, sixteenth = 0.25, thirty-second = 0.125. A dotted note lasts ×1.5; a triplet lasts ×2/3. Frequency in Hz is 1,000 ÷ duration in ms.

**Sources and dates:** the conversion rests on an arithmetic identity (one minute = 60,000 ms), with no dated source or standard. The pre-delay (1/64 to 1/16 of a note) and decay (one bar) values are common practical mixing choices, not taken from a standard or a publication: indicative values, not verified (checked on 14/10/2026)

### [Hyperfocal Distance & Depth of Field Calculator](https://kristools.com/calculator/depth-of-field-calculator)

**Formulas**
f = focal length (mm), N = f-number, c = circle of confusion (mm), s = focus distance. Hyperfocal distance H = f² ÷ (N × c) + f. Near limit = s(H − f) ÷ (H + s − 2f). Far limit = s(H − f) ÷ (H − s), infinite once s ≥ H.

**Sources and dates:** the d/1500 convention (sensor diagonal divided by 1,500) gives about 0.029 mm for full frame (43.3 mm diagonal), 0.019 mm for APS-C, 0.014 mm for Micro Four Thirds and 0.011 mm for a 1-inch sensor; the tool rounds these to 0.030, 0.020, 0.015 and 0.011 mm. The so-called "Zeiss" criterion (d/1730) is stricter, about 0.025 mm for full frame, and its attribution to Zeiss is disputed. The medium-format (0.039 mm) and smartphone (0.005 mm) values are indicative and unverified (checked on 14/10/2026)

### [Mic test: input level, waveform and local recording](https://kristools.com/calculator/mic-test)

**Method**
The tool asks for the microphone on click, with echo cancellation, noise suppression and automatic gain turned off, so you hear the mic as it is. On each block of 2,048 samples it computes the RMS value (square root of the mean of squares) and the peak (largest absolute value), then converts them to dBFS. The peak bar turns red from 0.99 of full scale, and a message flags a silent mic if nothing goes above −60 dBFS for 3 seconds.

**Sources and dates:** [MDN, getUserMedia(): secure context and errors](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia); [MDN, MediaRecorder.isTypeSupported()](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder/isTypeSupported_static); [MDN, MediaStreamTrack.getSettings()](https://developer.mozilla.org/en-US/docs/Web/API/MediaStreamTrack/getSettings) (checked 29/10/2026).

### [Guitar tuner with mic: standard and alternate tunings](https://kristools.com/calculator/guitar-tuner)

**Method**
The tool listens to the microphone, detects the pitch with the McLeod Pitch Method (MPM, pitchy library, no artificial intelligence) and compares it with the nearest string of the chosen tuning. The offset is given in cents: 1,200 × log2(measured frequency ÷ target frequency). To keep the needle steady, it takes the median of the last five readings, then a moving average. The needle turns green within ±5 cents, a tolerance chosen for this tool.

**Sources and dates:** ISO 16:1975, standard tuning frequency (A 440 Hz); Fender, alternate tunings; [pitchy, McLeod Pitch Method](https://github.com/ianprime0509/pitchy) (checked 29/10/2026).

### [Vocal range test: lowest note, highest note and voice type](https://kristools.com/calculator/vocal-range-test)

**Method**
The tool detects the sung pitch with the McLeod Pitch Method (pitchy library, no AI) and converts it to a note: n = 69 + 12 × log2(f ÷ 440). A note only counts if it is held for 300 ms within ±50 cents; readings one octave off, a classic detector error, are discarded. The lowest and highest held notes give the range.

**Sources and dates:** [Yale University Library, ranges from The New Harvard Dictionary of Music](https://web.library.yale.edu/print/book/export/html/3171); [pitchy, McLeod Pitch Method](https://github.com/ianprime0509/pitchy) (checked 29/10/2026).

### [Chord progression generator: Roman numerals and playback](https://kristools.com/calculator/chord-progression-generator)

**Method**
The tool builds the scale of the chosen key, major or natural minor, then stacks thirds on each degree: in major, I, IV and V are major, ii, iii and vi minor, vii° diminished. Each note takes the next letter of the scale, so spelling stays correct: F♯ major contains an E♯, and the V of G♯ minor is spelled D♯, F double sharp, A♯. Transposing means changing the tonic; the Roman numerals stay the same.

**Sources and dates:** [Open Music Theory 2e, 7.9 Four-Chord Schemas](https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_(Gotham_et_al.)/07%3A_Popular_Music/7.09%3A_Four-Chord_Schemas); [6.8 Blues Harmony](https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_(Gotham_et_al.)/06%3A_Jazz/6.08%3A_Blues_Harmony); [6.4 ii–V–I](https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_(Gotham_et_al.)/06%3A_Jazz/6.04%3A_iiVI); [7.10 Classical Schemas (lament)](https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_(Gotham_et_al.)/07%3A_Popular_Music/7.10%3A_Classical_Schemas_(in_a_Pop_Context)) (checked 29/10/2026)

### [Decibel meter: A-weighted sound level from your mic](https://kristools.com/calculator/decibel-meter)

**Method**
The tool reads the microphone without processing, computes the signal energy and applies the IEC 61672-1 A-weighting to each line of the spectrum: −19.1 dB at 100 Hz, 0 at 1,000 Hz, −2.5 dB at 10,000 Hz. The level follows an exponential average with a 125 ms (Fast) or 1 s (Slow) time constant. Leq is the energy average since the start, and the maximum is the highest Fast or Slow level reached. The result is in dBFS (A): 0 is the microphone's full scale and a full-scale sine reads −3.0 dBFS.

**Sources and dates:** [NIDCD (NIH), everyday levels and the 70 and 85 dB(A) thresholds](https://www.nidcd.nih.gov/health/noise-induced-hearing-loss); [NIOSH, recommended limit of 85 dB(A)](https://www.cdc.gov/niosh/noise/about/noise.html); [INRS, French Labour Code exposure values](https://www.inrs.fr/risques/bruit/reglementation.html); [WHO-ITU H.870, safe listening](https://www.who.int/publications/i/item/9789241515276); [NTi Audio, IEC 61672-1 Fast and Slow constants](https://www.nti-audio.com/en/support/know-how/fast-slow-impulse-time-weighting-what-do-they-mean) (checked 29/10/2026).

### [Online metronome: 20 to 300 BPM, time signatures, tap tempo](https://kristools.com/calculator/online-metronome)

**How the tempo stays accurate**
A JavaScript timer can drift by tens of milliseconds. The tool therefore follows the method described by Chris Wilson: a 25 ms timer, running in a Worker, schedules every click due in the next 100 ms on the audio clock. Sound starts exactly on time even if the display lags, and the beat lights read the same clock.

**Sources and dates:** [Chris Wilson, A tale of two clocks, web.dev](https://web.dev/articles/audio-scheduling); [OpenLearn, An introduction to music theory, 3.8 Compound time](https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-3.8) (checked 29/10/2026)

### [Dead pixel test: full-screen colors, gradients and grid](https://kristools.com/calculator/dead-pixel-test)

**Method**

- Clean the screen: a speck of dust looks like a dead pixel but moves when you wipe it.
- Start the test: the page goes full screen (Fullscreen API) and shows the first pattern.
- Step through the 12 patterns with the arrow keys, Space, a click or a swipe. Black reveals hot pixels and backlight bleed, white reveals dead pixels, red, green and blue a sub-pixel that is off or stuck, the gradients reveal banding and the grid geometry defects.
- Leave with Esc or the ✕ button.

**Sources and dates:** [WHATWG, Fullscreen API](https://fullscreen.spec.whatwg.org/); [W3C, WCAG 2.2, criterion 2.3.1 (three flashes)](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) (checked on 29/10/2026)

### [Drum machine: 16-step sequencer with swing and share link](https://kristools.com/calculator/drum-machine)

**Sources and dates:** [Chris Wilson, A tale of two clocks, web.dev](https://web.dev/articles/audio-scheduling); [RFC 3986, section 3.5 (fragment)](https://www.rfc-editor.org/rfc/rfc3986#section-3.5) (checked 29/10/2026)

### [Tone generator: 20 Hz to 20 kHz, waveforms and sweep](https://kristools.com/calculator/tone-generator)

**Sources and dates:** [WHO, Deafness and hearing loss: safe listening (6 March 2026)](https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening) (checked 29/10/2026)

### [Virtual piano: play with your keyboard, touch or MIDI](https://kristools.com/calculator/virtual-piano)

**Sources and dates:** [W3C, UI Events KeyboardEvent code Values (22/04/2025)](https://www.w3.org/TR/uievents-code/); [MDN browser-compat-data, MIDIAccess](https://github.com/mdn/browser-compat-data/blob/main/api/MIDIAccess.json); [MDN, Web MIDI API](https://developer.mozilla.org/en-US/docs/Web/API/Web_MIDI_API); [MIDI Association, Control Change messages](https://midi.org/midi-1-0-control-change-messages) (checked 29/10/2026)

### [Image compressor: target size in KB, resize in px or %](https://kristools.com/calculator/image-compressor)

**Method**
Each image is decoded in the browser with the orientation stored in the photo, redrawn on a canvas at the chosen size, then re-encoded with canvas.toBlob. In "Maximum size" mode, quality is found by binary search between 5 and 95: the tool tries 95, then 5, then halves the interval seven times and keeps the highest quality that fits. Seven halvings bring the gap down to 0.9 ÷ 27 ≈ 0.007, less than one quality point, in at most 9 encodes. If quality 5 is still too large, both sides are multiplied by √(target ÷ size) × 0.9 and the search starts again, up to four times.

**Sources and dates:** [HTML Standard (WHATWG), serializing bitmaps to a file](https://html.spec.whatwg.org/multipage/canvas.html); [HTML Standard (WHATWG), createImageBitmap and imageOrientation](https://html.spec.whatwg.org/multipage/imagebitmap-and-animations.html); [PNG Specification, Third Edition (W3C)](https://www.w3.org/TR/png-3/) (checked on 28/11/2026).

## Creators and social media (13 tools)

### [KDP PDF Formatter: Resize to Amazon Paperback Trim Size](https://kristools.com/calculator/kdp-pdf-formatter)

**Sources and dates:** Amazon KDP Help, [paperback trim size, bleed and margins page](https://kdp.amazon.com/en_US/help/topic/GVBQ3CMEQW3W2VL6) (trim sizes, 0.125 inch bleed, minimum margin table, 24 to 828 pages in black ink on white paper) (checked 14/10/2026).

### [Video Bitrate Calculator: File Size from 1080p to 8K](https://kristools.com/calculator/video-bitrate-calculator)

**Bitrate grid (Mbps, 24 or 30 fps)**
Codec1080p4K8KH.2641245120H.26572575AV151850ProRes1475032,000The bitrate is multiplied by 1.4 at 60 fps and by 2.2 at 120 fps, then rounded. ProRes, an intra-frame codec whose grid is given at 30 fps, follows the frame rate: × 0.8 at 24, × 2 at 60 and × 4 at 120 fps. A custom bitrate above 0 replaces the grid. Audio adds 0.32 Mbps. Size (MB) = total bitrate × seconds ÷ 8; size (GB) = MB ÷ 1,000; upload time = megabits ÷ 50 (50 Mbps upstream fibre).

**Sources (read on November 9, 2026):** [YouTube, recommended upload encoding settings](https://support.google.com/youtube/answer/1722171?hl=en); [Twitch, announcement of June 17, 2026](https://blog.twitch.tv/en/2026/06/17/introducing-dual-format-and-2k-streaming-on-twitch/); [Meta, Reels specifications of the Instagram API](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media); [Vimeo, compression guidelines](https://help.vimeo.com/hc/en-us/articles/12426043233169-Video-and-audio-compression-guidelines).

**Sources and dates:** [YouTube's recommended upload encoding settings](https://support.google.com/youtube/answer/1722171?hl=en) give 8 Mbps (1080p, 24-30 fps), 35 to 45 Mbps (4K, 24-30 fps) and 53 to 68 Mbps (4K, 48-60 fps). The 63 Mbps computed for 4K at 60 fps in H.264 falls inside that range; the 12 Mbps used for 1080p is above it. ProRes, H.265, AV1 and 8K bitrates are the tool's indicative values, not verified (checked on 14/10/2026).

### [Social Media Safe Zones: Reels, TikTok and Banner Sizes](https://kristools.com/calculator/social-media-safe-zones)

**Sources and dates:** [LinkedIn Help on the profile cover image](https://www.linkedin.com/help/linkedin/answer/a566232) recommends 1584 × 396 px (JPG or PNG under 8 MB). [YouTube Help on custom thumbnails](https://support.google.com/youtube/answer/72431?hl=en) now recommends 3840 × 2160 px at 16:9, with a minimum width of 640 px; the tool uses this size and scales its margins (60 and 180 px at 1280 × 720 become 180 and 540 px). Instagram and TikTok margins are the tool's guidelines, with no official source (checked on 14/10/2026; YouTube size rechecked on 15/10/2026).

### [TikTok Creator Rewards & RPM Earnings Simulator](https://kristools.com/calculator/tiktok-creator-rewards)

**Tool formulas**

- Qualified views = round(monthly views × qualified rate).
- Effective RPM = country RPM (or custom RPM) × length multiplier × retention multiplier.
- Length: × 1.15 from 120 s, × 1.08 from 90 to 119 s, × 1.00 below. High retention ticked: × 1.12; otherwise × 0.95.
- Monthly earnings = qualified views ÷ 1,000 × effective RPM; yearly = × 12; per video = monthly ÷ number of videos.Default RPMs, with the tool's range: United States 0.95 (0.60 to 1.80), United Kingdom 0.85, Canada and Australia 0.80, Germany 0.75, France 0.70 (0.40 to 1.20), Spain and Italy 0.45, Latin America 0.15, rest of the world 0.08.

**Sources and dates:** criteria shown by the tool (age 18, 10,000 followers, 100,000 views over 30 days, original videos longer than one minute, For You views over 5 seconds): conditions announced by TikTok for the Creator Rewards Program, indicative values, not verified because the official page could not be read online (checked on 14/10/2026).

### [YouTube Revenue Simulator (Long-Form, Shorts & Memberships)](https://kristools.com/calculator/youtube-revenue-simulator)

**Tool formulas**

- Long-form RPM = niche CPM × 0.55 × geography factor × 1.45 (videos of 8 min or more) or × 1.00.
- Geography factors: United States and Canada 1.4; France, UK, Germany 1.0; Southern Europe and Latin America 0.7; rest of the world 0.4.
- Shorts RPM = the niche's indicative RPM (0.02 to 0.09) × geography factor.
- Members = count × monthly price × 0.70.Long-form CPMs coded per niche: finance 18.5, tech and business 13, education 7.5, fitness 6.5, travel 5, gaming 3.5, entertainment 2.8, kids and music 1.8.

**Sources and dates:** the [YouTube partner earnings overview](https://support.google.com/youtube/answer/72902?hl=en) help page states that YouTube pays 55% of net ad revenue from videos on the watch page, 45% of the revenue allocated to the creator from the Shorts Creator Pool and 70% of net revenue from channel memberships and Super Chat. The page [Manage mid-roll ad breaks in long videos](https://support.google.com/youtube/answer/6175006?hl=en) limits mid-roll breaks to monetised videos of 8 minutes or longer (checked on 14/10/2026).

### [LinkedIn SSI Score & Organic Post Reach Simulator](https://kristools.com/calculator/linkedin-ssi-score)

**The formula**
Impressions = network size × 0.45 × format × SSI × engagement. The format factor is 2.3 for a PDF carousel, 1.6 for text only, 1.4 for a poll, 1.2 for text + image, 1.1 for video and 0.45 for a post with an external link. Ticking "external link in the body" multiplies the format by another 0.45. The SSI factor is 1.4 from 80 points, 1.15 from 65 to 79, 0.9 from 45 to 64 and 0.65 below. The engagement factor is 1.25 if you reply to comments within the first hour (0.85 otherwise), times 1.35 when comments run longer than five words.

**Sources and dates:** SSI definition (a 0-100 score covering professional brand, prospecting, engaging with insights and relationships) from [LinkedIn Sales Solutions' Social Selling Index page](https://business.linkedin.com/sell/resources/SSI); the four 25-point components follow the SSI dashboard. The reach multipliers are unverified assumptions (checked 14/10/2026).

### [Social Media Giveaway ROI & Retained Follower Cost Simulator](https://kristools.com/calculator/social-media-giveaway-roi)

**Formulas used**

- Total cost = prize value + ad budget + partner creator fee.
- Lost followers = followers gained × 30-day unfollow rate (rounded).
- Retained followers = followers gained − lost followers.
- Gross cost per follower = total cost ÷ followers gained; cost per retained follower = total cost ÷ retained followers.
- Cost per lead (CPL) = total cost ÷ emails collected, shown only if you enter some.

**Sources and dates:** [Instagram's promotion guidelines](https://help.instagram.com/179379842258600) require a complete release of Instagram by each entrant and a statement that the promotion is not sponsored or administered by Instagram, and forbid encouraging inaccurate tagging. These rules change: reread the page before each launch (checked 14/10/2026).

### [Social Video Bitrate & Safe-Zones Export Calculator](https://kristools.com/calculator/social-video-bitrate)

**Formulas**
Video (MB) = bitrate (Mbps) × duration (s) ÷ 8. Audio (MB) = audio bitrate (kbps) × duration ÷ 8,000 (decimal megabytes, as for video). Total = video + audio.

**Sources and dates:** [YouTube's recommended upload encoding settings](https://support.google.com/youtube/answer/1722171?hl=en) give 35 to 45 Mbps for 4K SDR (24 to 30 fps) and 53 to 68 Mbps (48 to 60 fps), 8 and 12 Mbps for 1080p, and 384 kbps for stereo audio: the tool's YouTube 4K preset uses the upper bounds. The Shorts presets (15 / 24 Mbps) exceed the 8 / 12 Mbps recommended for a 1080p frame (checked on 14/10/2026).

### [Social Profile Conversion Audit & Scorecard](https://kristools.com/calculator/social-profile-conversion-audit)

**Sources and dates:** on Instagram the [bio is limited to 150 characters](https://help.instagram.com/728994388226960/) and [up to 3 posts can be pinned](https://help.instagram.com/318456537074409/) to the top of the profile (Instagram Help Centre, checked 14/10/2026).

### [Meta Ads Simulator: Break-Even ROAS, Target CPA & Profit](https://kristools.com/calculator/meta-ads-simulator)

**Sources and dates:** standard French VAT rate of 20% in mainland France, applicable since 1 January 2014 (amending finance act for 2012, [BOFiP TVA-LIQ](https://bofip.impots.gouv.fr/bofip/1376-PGP.html/identifiant=BOI-TVA-LIQ-20-20140919)). The default campaign settings are indicative, unverified values (checked 14/10/2026).

### [TikTok Shop Affiliate & Creator Showcase Earnings Calculator](https://kristools.com/calculator/tiktok-shop-affiliate)

**Tool formulas**

- Product clicks = views × click-through rate (rounded to a whole number).
- Sales = clicks × product page conversion rate (rounded).
- GMV per video = sales × unit price; commission per video = GMV × commission rate.
- Equivalent RPM = commission ÷ views × 1,000.
- Monthly totals = per-video values × number of videos published.

**Sources and dates:** TikTok Shop Seller University (United States), "[How Standard Affiliate Commission Works](https://seller-us.tiktok.com/university/essay?knowledge_id=6077860360177451&lang=en)", article dated 14/09/2026: commission = (revenue − refunds) × rate; "[Setting Up Affiliate Collaborations](https://seller-us.tiktok.com/university/essay?knowledge_id=6837873164896001&lang=en)", article dated 16/07/2026: rates from 1% to 80% (consulted 14/10/2026).

### [Substack Paid Newsletter Revenue & Churn Forecaster](https://kristools.com/calculator/substack-paid-newsletter-revenue)

**Tool formulas**

- Paid subscribers = round(free list × conversion); annual subscribers = round(paid × annual share); the rest pay monthly.
- Gross MRR = monthly × monthly price + annual × annual price ÷ 12; ARR = MRR × 12.
- Net = gross × (1 − (platform fee + Stripe fees) ÷ 100).
- Projection: the free list grows each month at the rate entered; new sign-ups convert at the conversion rate, and the paid base loses the churn rate entered every month (3% by default).

**Sources and dates:** the [Substack FAQ on paid subscriptions](https://faq.substack.com/p/how-do-paid-subscriptions-on-substack) (article dated 24/11/2022, still online) states a 10% fee and quotes Stripe fees of 2.9% + $0.30 per transaction, plus a 0.5% recurring billing fee. Stripe rates vary with the card's country (checked on 14/10/2026).

### [YouTube thumbnail size: preview and format check](https://kristools.com/calculator/youtube-thumbnail-size)

**Method**
The tool reads the file's dimensions and size in your browser, compares width/height with 16/9 within 1%, and counts 2 MB as 2,000,000 bytes, the cautious reading. The mockups show four placements: home, search, up next and mobile, in light or dark theme, with the duration in the bottom-right corner.

**Sources and dates:** [YouTube Help, add video thumbnails](https://support.google.com/youtube/answer/72431) (checked on 29/10/2026)

## Video games (12 tools)

### [Twitch Revenue Calculator: 50/50, 70/30 Splits vs Kick](https://kristools.com/calculator/twitch-revenue-calculator)

**Tool formulas**

- Twitch subscriptions = (Tier 1 × 4.99 + Tier 2 × 9.99 + Tier 3 × 24.99) × share (0.50 or 0.70) + Prime subscribers × 1.45.
- Bits = number of Bits × 0.01.
- Ads = average viewers × live hours × 3 breaks per hour × 3.5 CPM ÷ 1,000.
- Kick = (Tier 1 + Tier 2 + Tier 3) × 5 × 0.95 + Bits at the same rate: each paying subscriber counts as one $5 Kick sub; no Prime, no ads.
- Net = gross × (1 − charges rate ÷ 100).

**Sources and dates:** [Twitch's 19 May 2025 announcement on the Plus Program](https://blog.twitch.tv/en/2025/05/19/supporting-streamers-in-latin-america/) describes two levels, 60/40 and 70/30, granted after three consecutive months of Plus Points (thresholds lowered to 50 and 200 points in Latin America from 1 June 2025, against 100 and 300 elsewhere). Standard 50/50 split, Twitch subscription prices and 1.45 per Prime subscriber: indicative values, not verified on an official page (checked on 14/10/2026). Kick's $5 price, 95/5 split and payouts: [Kick help center, "Understanding KICK's revenue split"](https://help.kick.com/en/articles/15159722-understanding-kick-s-revenue-split); 5-hour requirement: ["How to become a KICK Streamer"](https://help.kick.com/en/articles/12273402-how-to-become-a-kick-streamer-and-enable-subscriptions), both read on 28/11/2026. $0.01 per Bit: [official Twitch blog, 21 April 2017](https://cis.blog.twitch.tv/en/2017/04/21/and-now-something-for-our-non-partnered-streamers-53a36a863bca) ("1 cent per Bit"); the Twitch help center page could not be read on 27/10/2026.

### [Genshin Pull Calculator: Pity, Star Rail and WuWa Odds](https://kristools.com/calculator/gacha-pity-calculator)

**How the tool calculates**

- Available pulls = pulls in stock + premium currency ÷ cost per pull (160 Primogems, Stellar Jade or Astrite; 3 Saint Quartz; 120 Pyroxene; 300 Gems), rounded down.
- Each pull uses the game's base rate (0.6% Genshin and Star Rail, 0.8% Wuthering Waves, 1% FGO, 3% Blue Archive, 4% Nikke). From the soft pity threshold the rate rises in a straight line to 100% on the guaranteed pull (90 or 80). Chance of at least one 5★ = 1 − product of (1 − rate) over all pulls, starting from your current pity.
- Featured character with a 50/50: the tool tracks pity and guarantee pull by pull; each 5★ resets pity, and a lost 50/50 makes the next 5★ the featured one. On the Genshin Impact character banner, a 50/50 is won 55% of the time by default (see Capturing Radiance); in Star Rail and Wuthering Waves it stays at 50%. The worst case counts two full cycles (180 pulls from pity 0 in Genshin).

**Sources and dates:** Genshin Impact rules from the Genshin Impact Fandom wiki (Character Event Wish, Weapon Event Wish, Chronicled Wish, Paimon's Bargains, Commissions and Blessing of the Welkin Moon pages, read on 22/10/2026); Capturing Radiance and the single Fate Point from the HoYoverse notice “["Capturing Radiance" Mechanic: You Ask, I Answer!](https://genshin.hoyoverse.com/en/news/detail/125274)” of 16/08/2024, updated on 10/02/2025. Honkai: Star Rail: HoYoverse Help Center, “[How does the pity system work for different banners and reruns?](https://support.hoyoverse.com/hc/en-us/articles/50913710696217-How-does-the-pity-system-work-for-different-banners-and-reruns)” (updated on 23/09/2025) and “[How does the guarantee system work for the Light Cone Event Warp?](https://support.hoyoverse.com/hc/en-us/articles/50913708153625-How-does-the-guarantee-system-work-for-the-Light-Cone-Event-Warp-and-does-my-pity-carry-over)”, with the character banner 50/50 from the [Prydwen guide](https://www.prydwen.gg/star-rail/guides/gacha-system), read on 09/11/2026. Wuthering Waves: [Prydwen, “Gacha System”](https://www.prydwen.gg/wuthering-waves/guides/gacha), read on 09/11/2026 (Kuro Games' official notices do not display without a browser). Rates for FGO, Blue Archive and Nikke come from each game's banner “Details” screen; official pages could not be read online on 14/10/2026, so these are indicative, unverified values.

### [Elo Calculator: Rating Change and Win Probability](https://kristools.com/calculator/elo-calculator)

**Formula used by the tool**
Expected score: E = 1 / (1 + 10^((Rb − Ra) / 400)). Change: K × (S − E) with S = 1 for a win, 0.5 for a draw and 0 for a loss; the tool rounds each change to a whole number. The percentage shown is the expected score, which counts a draw as half a point, so it is not a strict probability of winning.

**Sources and dates:** [FIDE Rating Regulations](https://handbook.fide.com/chapter/B022024) applied from 1 March 2024, art. 7.2.1 (1400 floor), 8.3.1 (400-point rule, version of 1 October 2025), 8.3.3 (K-factor) and 8.3.4 (rounding); [FIDE Title Regulations](https://handbook.fide.com/chapter/B012024) applied from 1 January 2024, art. 1.3.1 and 1.5.3 (checked 28/10/2026).

### [Nether Portal Calculator: Minecraft Overworld Coordinates](https://kristools.com/calculator/nether-portal-calculator)

**Formulas used**

- Overworld → Nether: (floor(X ÷ 8), Y, floor(Z ÷ 8)).
- Nether → Overworld: (X × 8, Y, Z × 8).Floor means rounding down, negative values included: −1,601 ÷ 8 = −200.125 becomes −201, not −200. This is the method the official Minecraft Wiki describes.

**Example:** an Overworld portal at X = 800, Y = 64, Z = −1,600 matches X = 100, Y = 64, Z = −200 in the Nether. The tool also shows the command /tp &#64;p 100 64 -200 to check the spot in creative mode. Building the Nether portal at these exact coordinates stops it linking to a nearby portal.

**Sources and dates:** [Minecraft Wiki, Nether portal](https://minecraft.wiki/w/Nether_portal): 1:8 ratio on X and Z, Y unchanged, floor() rounding, search radii (page read for Java Edition 26.3, checked 14/10/2026).

### [Pokémon Weakness Calculator for Dual-Type Matchups](https://kristools.com/calculator/pokemon-weakness-calculator)

**Sources and dates:** Bulbapedia, Type: chart used since Generation VI, dual-type multipliers multiplied, Dark and Steel introduced in Generation II and Fairy in Generation VI (checked 14/10/2026).; [Bulbapedia, Type/Type chart](https://bulbapedia.bulbagarden.net/wiki/Type/Type_chart), Changes section: Generation I and Generation II to V differences (checked 22/10/2026); [PokéAPI](https://github.com/PokeAPI/pokeapi/tree/master/data/v2/csv), CSV files of the PokeAPI/pokeapi repository: Pokémon names in 4 languages, current and past types (read 22/10/2026). For a few recent forms with no Spanish or German name in PokéAPI, the name follows the pattern of the other forms (“Growlithe (Forma de Hisui)”) or reuses the English name.

### [Pokédex lookup: Pokémon base stats, types and weaknesses](https://kristools.com/calculator/pokedex-lookup)

**Sources and dates:** [PokéAPI, v2 documentation](https://pokeapi.co/docs/v2); [PokéAPI, about and trademark notice](https://pokeapi.co/about) (checked 15/10/2026)

### [Aim trainer: static targets, tracking and accuracy](https://kristools.com/calculator/aim-trainer)

**Sources and dates:** [W3C, Pointer Lock 2.0](https://www.w3.org/TR/pointerlock-2/) (checked on 29/10/2026)

### [Minecraft circle generator: ellipses, spheres and domes](https://kristools.com/calculator/minecraft-circle-generator)

**Building rule**
The shape is centred on the grid. With an odd diameter the centre falls in the middle of a block; with an even one, between four blocks; the block-centre rule handles both without manual offsets. In outline mode a block is kept when a cell outside the shape lies T steps or fewer up, down, left or right; with T = 1 you get the usual thin line, joined at the corners. For a sphere of diameter D, a block is solid when its centre is within D ÷ 2 of the centre; the shell keeps solid blocks with at least one of their six faces open to the outside.

**Sources and dates:** [Minecraft Wiki, altitude and build limits](https://minecraft.wiki/w/Altitude) (384 layers since 1.18); edge rule and counts: the tool's own geometry, checked for symmetry and layer totals (checked on 29/10/2026)

### [5e character sheet: point buy, modifiers, HP and skills](https://kristools.com/calculator/5e-character-sheet)

**Rules applied (SRD 5.2.1)**

- **Point buy**: 27 points, scores 8 to 15; costs 8 = 0, 9 = 1, 10 = 2, 11 = 3, 12 = 4, 13 = 5, 14 = 7, 15 = 9.
- **Standard array**: 15, 14, 13, 12, 10, 8, with the suggested placement for each class.
- **Background**: +2 and +1, or +1 to three abilities, never above 20.
- **Proficiency**: +2 (levels 1 to 4) up to +6 (17 to 20), added to proficient saves and skills.
- **Hit points**: maximum hit die + Con at level 1, then a fixed value per level (7, 6, 5 or 4 by class) + Con, at least 1.
- **Unarmored AC**: 10 + Dex; barbarian + Con; monk + Wis.

**Sources and dates:** [System Reference Document 5.2.1 (PDF)](https://media.dndbeyond.com/compendium-images/srd/5.2/SRD_CC_v5.2.1.pdf) (point costs, standard array, modifiers, proficiency, class traits, HP, AC, attribution); [Creative Commons BY 4.0 license](https://creativecommons.org/licenses/by/4.0/) (checked on 29/10/2026)

### [Twitch sub calculator: how much money your subs make](https://kristools.com/calculator/twitch-sub-calculator)

**The formula**
Streamer income = (paid Tier 1 subs + gifted subs) × Tier 1 price + Tier 2 subs × Tier 2 price + Tier 3 subs × Tier 3 price, minus any sales tax and fees, times the streamer's share; then add Prime subs × the fixed payout per Prime sub. The share is 50% by default, 60% or 70% in the Plus Program. The reverse calculation divides the target income by the net of one Tier 1 sub and rounds up.

**Sources and dates:** Twitch, [An Update to Several Streamer Payout Programs](https://blog.twitch.tv/en/2024/01/24/an-update-to-several-streamer-payout-programs/) (January 24, 2024: 60/40 and 70/30 shares, Plus Points, fixed Prime rate by country); [Updates to Subscription Pricing](https://blog.twitch.tv/en/2024/02/20/updates-to-subscription-pricing/) (February 20, 2024: Tier 1 prices in the UK, Canada, Australia and Turkey, same share on gifted subs); [Supporting Streamers in Latin America](https://blog.twitch.tv/en/2025/05/19/supporting-streamers-in-latin-america/) (May 19, 2025: 50 and 200 point thresholds) (verified on November 21, 2026).

### [Free Fire diamonds to USD: pack prices and real cost](https://kristools.com/calculator/free-fire-diamonds-to-usd)

**Method**
You can only buy whole packs (100, 310, 520, 1,060, 2,180 or 5,600 diamonds). The tool finds the cheapest combination that gives at least the amount you need, then the most diamonds a budget can buy. The price per 100 diamonds is pack price × 100 ÷ diamonds in the pack.

**Sources and dates:** [US App Store, Free Fire, in-app purchases](https://apps.apple.com/us/app/id1300146617); [App Store Brazil](https://apps.apple.com/br/app/id1300146617); [App Store Mexico](https://apps.apple.com/mx/app/id1300146617); [Garena Topup Center, pack sizes](https://shop.garena.sg/?app=100067); [ECB euro reference rates of November 20, 2026](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) (checked on November 21, 2026).

### [V-Bucks to USD: pack prices and the real cost](https://kristools.com/calculator/v-bucks-to-usd)

**Method**
You can only buy whole packs. The tool finds the cheapest combination of packs that gives at least the amount you need, then the largest amount a budget can buy. The pro rata value is amount × pack price ÷ V-Bucks in the pack: a ballpark figure, not a purchase price.

**Sources and dates:** [Epic Games, Fortnite V-Bucks Price Increase (March 10, 2026)](https://www.fortnite.com/news/fortnite-v-bucks-price-increase); [Epic Games Store, V-Bucks pack pages (euro prices shown from France)](https://store.epicgames.com/p/fortnite--800-v-bucks-core); [ECB euro reference rates of November 20, 2026](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html); Peruvian sol: BCRP rate of October 21, 2026 (checked on November 21, 2026).

## Games and pastimes (10 tools)

### [Chess stats: Chess.com and Lichess player ratings](https://kristools.com/calculator/chess-com-stats)

**Sources and dates:** [Chess.com, Published-Data API documentation](https://www.chess.com/news/view/published-data-api) (checked 22/10/2026); [Chess.com, how ratings work (Glicko)](https://support.chess.com/en/articles/8566476-how-do-ratings-work-on-chess-com) (checked 15/10/2026); [Lichess, API documentation](https://lichess.org/api) and [Lichess FAQ on ratings (Glicko-2, provisional ratings)](https://lichess.org/faq) (checked 22/10/2026)

### [Sudoku: play, solve and generate unique-solution grids](https://kristools.com/calculator/sudoku)

**Sources and dates:** [Nikoli, sudoku rules](https://www.nikoli.co.jp/en/?p=24244); [McGuire, Tugemann and Civario, There is no 16-Clue Sudoku (arXiv, 2012, revised 2013)](https://arxiv.org/abs/1201.0749) (checked on 29/10/2026)

### [Chess clock: time controls, Fischer increment and delay](https://kristools.com/calculator/chess-clock)

**Accurate in the background**
Time is not counted down tick by tick: it is recomputed from the moment the move started. If the tab goes to the background, the display catches up on return and a flag that fell meanwhile is dated to the exact instant. The screen stays on where the browser allows it, and the end-of-time sound needs a first tap (a browser rule for audio).

**Sources and dates:** [FIDE, Laws of Chess (in force from January 1, 2023)](https://handbook.fide.com/chapter/E012023): Article 6.3.2, glossary, Appendices A.1 and B.1; [Lichess, FAQ](https://lichess.org/faq): estimated game duration (checked October 29, 2026).

### [Padel americano generator: rotations, scores, standings](https://kristools.com/calculator/padel-americano-generator)

**Sources and dates:** [International Padel Federation (FIP), Rules of Padel](https://www.padelfip.com/wp-content/uploads/2025/12/FIP_Rules-of-Padel.pdf), applicable from 01/01/2026 (checked October 29, 2026).

### [Reaction time test: 5 trials with mean and median](https://kristools.com/calculator/reaction-time-test)

**Sources and dates:** [Woods et al., Factors influencing the latency of simple reaction time, Frontiers in Human Neuroscience, 2015](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2015.00131/full) (checked on 29/10/2026)

### [Knitting row counter: repeats, stitches and screen awake](https://kristools.com/calculator/knitting-row-counter)

**Method**

- The first counter counts rows. Big button, space bar (outside text fields) and a short vibration on phones that support it.
- Other counters count whatever you need: stitches, decreases, pattern repeats. Tick “Moves with” so a counter follows the main one.
- Set to N, a counter shows the current row of the repeat (0 to N − 1) and the number of completed repeats.
- “Undo” restores the state before the last press, linked counters included.

**Sources and dates:** [W3C, Screen Wake Lock API](https://www.w3.org/TR/screen-wake-lock/) (checked on 29/10/2026)

### [Chess openings: explorer with ECO codes and variations](https://kristools.com/calculator/chess-openings)

**Sources and dates:** [lichess-org/chess-openings (CC0)](https://github.com/lichess-org/chess-openings); [chess.js (BSD-2-Clause)](https://github.com/jhlywa/chess.js); [lichess API, Opening Explorer (OAuth2)](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/tags/openingexplorer/masters.yaml); [pieces by Colin M. L. Burnett (BSD)](https://commons.wikimedia.org/wiki/File:Chess_klt45.svg) (checked 29/10/2026)

### [Knitting gauge calculator: stitches, rows and yarn needed](https://kristools.com/calculator/knitting-gauge-calculator)

**Formulas**

- Stitches = width × stitches per 10 cm ÷ 10 (or per 4 in ÷ 4).
- Rows = height × rows per 10 cm ÷ 10.
- Pattern conversion: pattern stitches × your gauge ÷ pattern gauge.
- Yarn (g) = swatch weight × area to knit ÷ swatch area × (1 + margin).

**Sources and dates:** [Craft Yarn Council, Standard Yarn Weight System](https://www.craftyarncouncil.com/standards/yarn-weight-system) (checked on 29/10/2026)

### [Pickleball score keeper: doubles, singles and score calls](https://kristools.com/calculator/pickleball-score-keeper)

**Rules applied**

- Points: only the serving side scores (rule 4.A); the server switches courts after each point won.
- Positions: the player who served first for the team is on the right when the team score is zero or even, on the left when it is odd (5.B.4). After each side out, the first server is the player on the right.
- Servers: server 1 serves until a rally is lost, then server 2; another lost rally is a side out (5.B.5 and 5.B.6).
- Winning: 11, 15 or 21 points, win by 2 (15.C); change ends at 6, 8 or 11 points in a single game or tie-breaker (21.B).
- Option: rally scoring is a provisional rule (14.A): a point on every rally, one server per team, a two-number call.

**Sources and dates:** [USA Pickleball, 2026 Official Rulebook, rules 4, 5, 6.B, 14.A, 15.C and 21.B](https://usapickleball.org/docs/rules/USAP-Official-Rulebook.pdf) (checked 29/10/2026)

### [Tier list maker: drag and drop, images and PNG export](https://kristools.com/calculator/tier-list-maker)

**Method**
Add text items (one per line) or pictures from your device: they land in the “Items to rank” area. Move them into the S, A, B, C and D rows with the mouse, a finger (long press) or the keyboard. Each row can be renamed, recolored or deleted; its items then go back to the unranked area.

**Sources and dates:** [W3C, Understanding WCAG 2.2, success criterion 2.5.7 Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html); [W3C, File API (blob URLs and revocation)](https://www.w3.org/TR/FileAPI/) (checked on 29/10/2026)

## Parties and gifts (9 tools)

### [Wedding Drinks Calculator: How Much Wine, Champagne & Beer](https://kristools.com/calculator/wedding-drinks-calculator)

**Sources and dates:** Santé publique France, [page on reducing alcohol risks](https://www.santepubliquefrance.fr/en/alcool/how-can-you-reduce-risks-associated-alcohol-consumption), updated on 26 January 2026: 10 g standard drink and benchmarks from the 2017 expert opinion (Santé publique France and the French National Cancer Institute); [French Public Health Code, article L3323-4](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006688014), version in force on 14/10/2026. The 6 flutes and 5 glasses per bottle are indicative values, not verified against an official source (checked on 14/10/2026).

### [Spin the wheel: random name picker with a fair draw](https://kristools.com/calculator/spin-the-wheel)

**Sources and dates:** [W3C, Web Cryptography API, getRandomValues method](https://w3c.github.io/webcrypto/) (checked on 29/10/2026)

### [Secret Santa generator: exclusions and one link per person](https://kristools.com/calculator/secret-santa-generator)

**Method**

- Enter at least 3 participants with distinct names.
- Add exclusions. A couple is excluded both ways. Last year's draw is excluded one way: if Alice gave to Bruno, she cannot give to him again, but Bruno can give to Alice.
- Before drawing, the tool checks that at least one draw meets every rule; if not, it says so instead of searching forever.
- The draw uses the browser's cryptographic randomness (crypto.getRandomValues). Participants are shuffled and the first shuffle that meets every rule is kept, so each valid draw has the same chance. If there are very many exclusions, a controlled backtracking search takes over, and equal chances are then no longer guaranteed.

**Sources and dates:** [W3C, Web Cryptography API (getRandomValues)](https://www.w3.org/TR/WebCryptoAPI/); [IETF, RFC 3986, section 3.5 (fragment)](https://www.rfc-editor.org/rfc/rfc3986#section-3.5) (checked on 29/10/2026)

### [Christmas budget calculator: gift list and money left](https://kristools.com/calculator/christmas-budget-calculator)

**Method**

- Enter the total budget and the currency, which is for display only: no amount is converted.
- Add the optional non-gift costs: holiday meals, decorations and tree, shipping and wrapping. Leave 0 for those that do not apply.
- Suggested share = (total budget − planned non-gift costs) ÷ number of people, rounded down to a whole unit; the rounding remainder is shown. The “Apply to everyone” button copies it to the whole list, which you then adjust.
- For each person: left = planned − spent. A negative amount means overspending.

**Sources and dates:** [WHATWG, HTML Living Standard, Web storage (localStorage)](https://html.spec.whatwg.org/multipage/webstorage.html) (checked on 21/11/2026)

### [Christmas countdown: how many days until Christmas](https://kristools.com/calculator/christmas-countdown)

**Method**

- **Sleeps (calendar days)**: the event's date minus today's date. On the eve, 1 sleep is left; on the day itself, the tool shows “today”.
- **Exact countdown**: time left until 12:00 a.m. on the day of the event, in the device's time zone, updated every second. Once the current day has started, it shows one full day less than the sleeps.
- **Rollover**: Christmas and Christmas Eve stay on screen until their day ends, then the tool moves to next year's. New Year's Day stays on 1 January until that day ends.

**Sources and dates:** [USCCB, What is Advent? (Universal Norms on the Liturgical Year and the Calendar)](https://www.usccb.org/prayer-worship/liturgical-year/advent) (checked on 21/11/2026)

### [Letter to Santa template: fill in and print on A4](https://kristools.com/calculator/letter-to-santa-template)

**Sources and dates:** [La Poste, letter to Père Noël](https://www.laposte.fr/lettre-pere-noel); [Deutsche Post, Himmelpfort](https://www.deutschepost.de/de/w/weihnachtspost/weihnachtsmann-christkind/himmelpfort.html); [Canada Post, Santa letter program](https://www.canadapost-postescanada.ca/cpc/en/our-company/write-letter-to-santa.page); [USPS, Operation Santa 2026](https://about.usps.com/newsroom/national-releases/2026/0914-usps-operation-santa-program-now-accepting-letters.htm) (checked 28/11/2026)

### [Baby name generator: official US, France and Spain ranks](https://kristools.com/calculator/baby-name-generator)

**Sources and dates:** [INSEE, Fichier des prénoms, July 2026 edition](https://www.insee.fr/fr/statistiques/8595130) (Licence Ouverte 2.0, [legal notice](https://www.insee.fr/fr/information/2008466)); [INE, names of newborns 2025](https://www.ine.es/daco/daco42/nombyapel/nomnac25.xlsx) (CC BY 4.0, [legal notice](https://www.ine.es/dyngs/AYU/index.htm?cid=125)); [SSA, Baby Names from Social Security Card Applications, National Data](https://catalog.data.gov/dataset/baby-names-from-social-security-card-applications-national-data) (births 1880 to 2025, CC0 1.0 public domain dedication); checked on 04/12/2026.

### [Wedding seating chart: auto seating, poster and table cards](https://kristools.com/calculator/wedding-seating-chart)

**Sources and dates:** no outside data, the seating rules are the tool's own as described above (checked on 12/04/2026).

### [2027 Bingo Card Maker: Goals, Words, 75 and 90 Balls](https://kristools.com/calculator/bingo-card-generator)

**Rules for number cards**
In 75-ball bingo, only the numbers 1 to 15 go in the B column, 16 to 30 in I, 31 to 45 in N, 46 to 60 in G and 61 to 75 in O. The free center square is the usual practice and can be switched off. In 90-ball bingo, the ticket has 27 squares and 15 different numbers, 5 per row; each column holds 1 to 3 numbers and none is empty. Grouping columns by tens (1-9, 10-19 … 80-90) is the usual layout.

**Sources and dates:** [Minnesota Rules 7861.0270](https://www.revisor.mn.gov/rules/7861.0270/), [Minnesota Gambling Control Board](https://mn.gov/gcb/manual/conduct-games/bingo/items-used/), [Decreto 181/2002 (Galicia)](https://www.xunta.gal/dog/Publicados/2002/20020527/Anuncio83A6_es.html) (checked on 12/04/2026).

## Ramadan and Muslim holidays (7 tools)

### [Ramadan timetable 2027 to print: suhoor and iftar times](https://kristools.com/calculator/ramadan-timetable)

**Method**

- **Maghrib and iftar**: the sun goes below the horizon (0.833° with refraction). Every method gives the same time.
- **Fajr and Isha**: the sun is at a set angle below the horizon. The Muslim World League uses 18° and 17°, North America 15°, many calendars in France 12°.
- **Asr**: an object's shadow exceeds its height once, or twice in the Hanafi school.
- **Imsak**: a margin before dawn, 10 minutes in many timetables.

**Sources and dates:** [Official angles by country, Islamic Network](https://api.aladhan.com/v1/methods) (checked on 17 December 2026)

### [Islamic holidays 2027: dates, countdown and cards](https://kristools.com/calculator/islamic-holidays)

**Sources and dates:** [Ramadan and Eid 2027 dates in France (CTMF), ObservAlgérie, in French](https://observalgerie.com/2026/11/11/societe/ramadan-et-aid-el-fitr-2027-en-france-les-dates-deja-connues) ; [Eid al-Adha 2027, Mediaterranee, in French](https://www.mediaterranee.com/guides/aid-el-adha-2027-date-en-france-algerie-maroc-et-tunisie) (checked on 17 December 2026)

### [Hijri date converter: Gregorian to Hijri and back](https://kristools.com/calculator/hijri-date-converter)

**Sources and dates:** [The Umm al-Qura calendar, R. H. van Gent, Utrecht University](https://webspace.science.uu.nl/~gent0113/islam/ummalqura.htm) ; [Ramadan and Eid 2027 dates in France (CTMF), ObservAlgérie, in French](https://observalgerie.com/2026/11/11/societe/ramadan-et-aid-el-fitr-2027-en-france-les-dates-deja-connues) (checked on 17 December 2026)

### [Zakat calculator: savings, gold, silver and nisab](https://kristools.com/calculator/zakat-calculator)

**Formula**
Zakat = (cash + accounts + gold + silver + trade goods + reliable receivables − debts due) × 2.5%. If you count by the civil year, which is 11 days longer, the rate becomes 2.577%.

**Sources and dates:** [Nisab 1448, Grand Mosque of Paris, ObservAlgérie, in French](https://observalgerie.com/2026/06/17/societe/nissab-de-la-zakat-al-maal-2026-en-france-le-montant-est-fixe/) ; [Zakat al-fitr 2026, Grand Mosque of Paris, TSA, in French](https://www.tsa-algerie.com/france-la-grande-mosquee-de-paris-fixe-le-montant-de-la-zakat-2026/) ; [Zakat al-fitr at €9 (CFCM), Tunisie Numérique, in French](https://www.tunisienumerique.com/aid-el-fitr-en-france-le-cfcm-annonce-la-date-et-fixe-zakat-el-fitr-a-9-euros-par-personne/) (checked on 17 December 2026)

### [Ramadan calendar for kids: 30 doors, 30 ideas](https://kristools.com/calculator/ramadan-calendar-kids)

**Sources and dates:** [Ramadan and Eid 2027 dates in France (CTMF), ObservAlgérie, in French](https://observalgerie.com/2026/11/11/societe/ramadan-et-aid-el-fitr-2027-en-france-les-dates-deja-connues) (checked on 17 December 2026)

### [Quran reading plan: pages per day and a tracker](https://kristools.com/calculator/quran-reading-plan)

**Sources and dates:** [Quran pages and juz, Madinah edition, Al Quran Cloud](https://alquran.cloud/api) (checked on 17 December 2026)

### [Ramadan coloring and activities to print (PDF)](https://kristools.com/calculator/ramadan-activities-printable)

**Sources and dates:** [Ramadan and Eid 2027 dates in France (CTMF), ObservAlgérie, in French](https://observalgerie.com/2026/11/11/societe/ramadan-et-aid-el-fitr-2027-en-france-les-dates-deja-connues) (checked on 17 December 2026)

## Astrology and divination (5 tools)

### [Chinese Zodiac Calculator: Animal, Element and Yin/Yang](https://kristools.com/calculator/chinese-zodiac-calculator)

**Rules used**

- **Animal** = (year − 4) modulo 12, in the order Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat, Monkey, Rooster, Dog, Pig.
- **Element** by last digit: 0-1 Metal, 2-3 Water, 4-5 Wood, 6-7 Fire, 8-9 Earth.
- **Polarity**: even year Yang, odd year Yin.
- **Hour animal**: the day is split into 12 two-hour periods, from 11 pm-1 am (Rat) to 9-11 pm (Pig).

**Sources and dates:** 2026 Lunar New Year date (17 February, Bing-wu year of the Horse) from the [Hong Kong Observatory Gregorian-Lunar conversion table for 2026](https://www.hko.gov.hk/en/gts/time/calendar/text/files/T2026e.txt) (checked 14/10/2026).

### [Moon Phase Calculator: Illumination and Esoteric Rituals](https://kristools.com/calculator/moon-phase-calculator)

**Calculation**
The chosen date is read at noon, local time on your device. The Moon's age is the gap from the 11/01/2024 new moon (11:57 UT), folded into a 29.53058867-day cycle. Phases are assigned by age bands centred on the principal phases (± 0.92 days): new moon from 28.61 to 0.92 days, waxing crescent to 6.46, first quarter to 8.30, waxing gibbous to 13.84, full moon to 15.69, waning gibbous to 21.23, last quarter to 23.07, then waning crescent.

**Checked example:** the US Naval Observatory gives the full moon on 26 October 2026 at 04:12 UT. For 26/10/2026 (Paris time) the tool computes an age of 14.9 days and 100% illumination, and shows Full Moon. The new moon of 10 October 2026 (15:50 UT), however, is shown that day as a 1% waning crescent: for this lunation the mean model runs almost a day late, and New Moon appears on the 11th.

**Sources and dates:** [US Naval Observatory, Dates of Primary Phases of the Moon](https://aa.usno.navy.mil/data/MoonPhases): new moon of 11/01/2024 at 11:57 UT, October 2026 phases (checked 14/10/2026).

### [Biorhythm Calculator: Physical, Emotional, Intellectual](https://kristools.com/calculator/biorhythm-calculator)

**Formula**

Days lived = number of whole days between the date of birth and the analysis date. For each cycle of length T (23, 28 or 33 days): value = sin(2π × days ÷ T) × 100, rounded. The value ranges from −100% to +100% and crosses 0 every T ÷ 2 days, i.e. every 11.5 days for the physical cycle, 14 for the emotional one and 16.5 for the intellectual one. Biorhythm theory calls these zero crossings "critical days".

**Sources and dates:** [Touitou et al., "The biorhythm concept revisited", Chronobiology International, 2026](https://pubmed.ncbi.nlm.nih.gov/41902722/) (critical review published online 28/03/2026: no experimental validation and no physiological mechanism) (checked 14/10/2026)

### [Human Design chart: type, authority, profile and gates](https://kristools.com/calculator/human-design-chart)

**Method**
The tool converts the birth time to UTC with the chosen time zone, then computes geocentric positions of the Sun, the Earth (Sun + 180°), the Moon, the lunar nodes and the planets from Mercury to Pluto, as tropical ecliptic longitude of date. The design moment is when the Sun was 88° behind, 86 to 93 days before birth. For each longitude, subtract 302°, divide by 5.625° for the gate's rank on the wheel, then divide the remainder by 0.9375° for the line, from 1 to 6.

**Sources and dates:** [Jovian Archive, Human Design dictionary](https://jovianarchive.com/pages/human-design-dictionary) (88° of solar arc, profile, channels, types, emotional, sacral and splenic authority); [Jovian Archive, self-projected and mental authority](https://jovianarchive.com/pages/self-projected-authority-in-human-design-the-projectors-voice); [Jovian Archive, ego manifested authority](https://jovianarchive.com/pages/ego-manifested-authority-in-human-design-the-will-that-speaks); gate 41 at 302° checked against the Sun's entry into that gate published by Jovian Archive, 22 January (computed: 22/01/2024 at 13:18 UTC); mean node: J. Meeus, Astronomical Algorithms, eq. 47.7; ephemeris: [astronomy-engine](https://github.com/cosinekitty/astronomy) (checked on 29/10/2026)

### [Solar eclipse 2027: local times and totality by city](https://kristools.com/calculator/solar-eclipse-2027)

**Method**
For the chosen place, the tool finds the local circumstances of the eclipse with the astronomy-engine library: first contact (start), second contact (start of totality), maximum, third contact (end of totality) and last contact, with the Sun's altitude at each moment and the share of the solar disc covered at maximum. Times are shown in the city's time zone (GeoNames data), rounded to the minute; for typed coordinates you choose the zone, UTC by default.

**Sources and dates:** [NASA, path of the total solar eclipse of 2 August 2027](https://eclipse.gsfc.nasa.gov/SEpath/SEpath2001/SE2027Aug02Tpath.html) (Eclipse Predictions by Fred Espenak, NASA's GSFC); [NASA, Javascript Solar Eclipse Explorer](https://eclipse.gsfc.nasa.gov/JSEX/JSEX-index.html) (time check); [NASA, eclipse viewing safety](https://science.nasa.gov/eclipses/safety/); [astronomy-engine](https://github.com/cosinekitty/astronomy); cities: [GeoNames](https://www.geonames.org/), CC BY 4.0; coastlines: Natural Earth, public domain (checked on 29/10/2026)

## Stickers and printables (42 tools)

### [Calendar with US Federal Holidays and Moon Phases](https://kristools.com/calculator/calendar-with-us-holidays)

**Sources and dates:** France: [French Labour Code, art. L3133-1](https://www.legifrance.gouv.fr/codes/id/LEGISCTA000033008129/) and [service-public.fr, public holidays in 2026](https://www.service-public.gouv.fr/particuliers/vosdroits/F2405); United States: [OPM, Federal Holidays](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/); United Kingdom: [GOV.UK, bank holidays](https://www.gov.uk/bank-holidays); Germany: [BMI, the 9 public holidays common to all states](https://www.bmi.bund.de/DE/themen/verfassung/staatliche-symbole/nationale-feiertage/nationale-feiertage-node.html); Spain: [BOE, public holidays for 2026](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-21667); Brazil: [Ministério da Gestão, official 2026 calendar (portaria MGI nº 11.460/2025)](https://www.gov.br/gestao/pt-br/assuntos/noticias/2025/dezembro/confira-o-calendario-oficial-de-feriados-nacionais-e-pontos-facultativos-em-2026); Italy: [Normattiva, Law 260/1949, art. 2](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1949-05-27;260~art2) (checked 27/10/2026).

### [Habit tracker: monthly grid, streaks and completion rate](https://kristools.com/calculator/habit-tracker)

**Rules**

- **Current streak**: count back from today, or from yesterday if today is not ticked yet, as long as days are ticked.
- **Best streak**: the longest run of consecutive ticked days, across all months.
- **Monthly rate**: ticked days ÷ days elapsed in the month, today included; a past month counts all its days.

**Sources and dates:** [MDN Web Docs, Date.prototype.toISOString()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString), time zone always UTC (checked on 29/10/2026)

### [Free printable Christmas stickers in transparent PNG](https://kristools.com/calculator/printable-christmas-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Advent calendar numbers 1 to 24: free printable stickers](https://kristools.com/calculator/advent-calendar-numbers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Cute kawaii Christmas stickers: free printable PNG](https://kristools.com/calculator/cute-kawaii-christmas-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Gingerbread stickers: free printable gingerbread man PNG](https://kristools.com/calculator/gingerbread-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Christmas animal stickers: free printable cozy plush PNG](https://kristools.com/calculator/christmas-animal-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Printable Christmas gift tags: free blank PNG tags](https://kristools.com/calculator/printable-christmas-gift-tags)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Vintage Christmas stickers: free printable Victorian PNG](https://kristools.com/calculator/vintage-christmas-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Blue Christmas stickers: free printable blue and silver PNG](https://kristools.com/calculator/blue-christmas-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Coquette Christmas stickers: free printable pink bow PNG](https://kristools.com/calculator/coquette-christmas-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Tropical Christmas stickers: free printable summer PNG](https://kristools.com/calculator/tropical-christmas-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Christmas alphabet letters: free printable A to Z stickers](https://kristools.com/calculator/christmas-alphabet-letters)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Christmas bow stickers: free printable coquette bows in PNG](https://kristools.com/calculator/christmas-bow-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Retro Christmas stickers: free printable mid-century PNG](https://kristools.com/calculator/retro-christmas-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Icy blue Christmas stickers: free winter wonderland PNG](https://kristools.com/calculator/icy-blue-christmas-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Vintage Christmas gift tags: free blank Victorian PNG](https://kristools.com/calculator/vintage-christmas-gift-tags)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Woodland animal Christmas stickers: free printable PNG](https://kristools.com/calculator/woodland-animal-christmas-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Classic watercolor Christmas stickers: free printable PNG](https://kristools.com/calculator/classic-watercolor-christmas-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Cozy December stickers: free printable planner kit](https://kristools.com/calculator/cozy-december-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Victorian Christmas stickers: printable old-world ephemera](https://kristools.com/calculator/victorian-christmas-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [3D scrapbook stickers: free printable glossy puffy PNGs](https://kristools.com/calculator/3d-scrapbook-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Printable aesthetic stickers: free Gen Z PNG sticker pack](https://kristools.com/calculator/aesthetic-gen-z-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Printable Y2K stickers: free chrome and holographic PNG](https://kristools.com/calculator/y2k-stickers-printable)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Printable coquette stickers: free bows, pearls and lace PNG](https://kristools.com/calculator/coquette-stickers-printable)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Planner icon stickers: free printable pastel icons in PNG](https://kristools.com/calculator/planner-icon-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Vintage ephemera stickers: free printable junk journal PNGs](https://kristools.com/calculator/vintage-ephemera-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Printable toy bin labels with pictures, free PNG](https://kristools.com/calculator/toy-bin-labels-printable)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Funny quote stickers: free printable sassy planner PNG](https://kristools.com/calculator/funny-quote-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Cute cat stickers: free printable cat PNG for planners](https://kristools.com/calculator/cute-cat-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Woodland stickers: free printable nature journal PNG](https://kristools.com/calculator/woodland-journal-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Printable wedding stickers: free elegant wedding PNG](https://kristools.com/calculator/printable-wedding-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Printable self care stickers: free pastel 3D clay PNG](https://kristools.com/calculator/self-care-stickers-printable)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Printable Black girl joy stickers: free Black women PNG](https://kristools.com/calculator/black-girl-joy-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Neutral stationery stickers: free printable beige PNGs](https://kristools.com/calculator/neutral-stationery-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Victorian floral stickers: free printable vintage flowers](https://kristools.com/calculator/victorian-floral-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Kids audio card art: free printable illustrations](https://kristools.com/calculator/kids-audio-card-art)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Dark academia stickers: free printable PNG for journals](https://kristools.com/calculator/dark-academia-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Free printable stickers in transparent PNG](https://kristools.com/calculator/printable-stickers)

**Sources and dates:** [Cricut Help, How large can I Print Then Cut? (edited 19/08/2026)](https://help.cricut.com/hc/en-us/articles/360009429814-How-large-can-I-Print-Then-Cut); [Avery Help, Pixel Requirements for Images in Design & Print and WePrint](https://www.avery.com/help/article/pixel-requirements-for-images) (checked on 22/11/2026)

### [Printable 2027 calendar with holidays and school breaks](https://kristools.com/calculator/printable-calendar-2027)

**Sources and dates:** [service-public.gouv.fr, French holidays 2027](https://www.service-public.gouv.fr/particuliers/vosdroits/F2405), [BMI, German national holidays](https://www.bmi.bund.de/DE/themen/verfassung/staatliche-symbole/nationale-feiertage/nationale-feiertage-node.html), [BOE, Spanish holidays 2027](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-21254), [gov.uk, bank holidays](https://www.gov.uk/bank-holidays), [OPM, federal holidays](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/); Belgian law of 4 January 1974, Austrian Arbeitsruhegesetz § 7, Swiss Federal Office of Justice list, Italian laws 260/1949, 54/1977, 336/2000 and 151/2025 and DPR 792/1985, Portuguese Labour Code art. 234, Brazilian laws 662/1949, 6.802/1980, 14.759/2023 and 9.093/1995, Canada Labour Code s. 166 and Holidays Act (checked 28/11/2026)

### [Chore chart: sticker, potty and behavior charts to print](https://kristools.com/calculator/chore-chart)

**Sources and dates:** [AAP, HealthyChildren.org, Creating a Toilet Training Plan](https://www.healthychildren.org/English/ages-stages/toddler/toilet-training/Pages/Creating-a-Toilet-Training-Plan.aspx) (checked on 12/04/2026)

### [Word Search Maker: Printable Puzzles With Answer Key](https://kristools.com/calculator/word-search-maker)

**Sources and dates:** [RAE, Diccionario panhispánico de dudas: ñ](https://www.rae.es/dpd/%C3%B1) (checked on 12/04/2026).

