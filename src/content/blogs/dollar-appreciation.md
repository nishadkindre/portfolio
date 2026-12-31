---
title: "The dollar moved. Did your salary? Introducing RupeeShift"
description: "The dollar rose 7.9% against the rupee. RupeeShift shows what that did to your salary."
date: 2026-12-31
topics: [Personal Finance, Salary, Exchange Rates, Side Projects]
banner: /blog-banners/dollar-appreciation.jpg
bannerAlt: Illustration of a balance scale weighing a dollar coin against a rupee coin under a rising arrow, surrounded by office workers, a developer, a freelancer and an employee deep in thought
---

Between April 2025 and March 2026, the dollar rose about 7.9% against the rupee, from roughly ₹85.60 to ₹92.35. Nobody sent you a letter about it, but it changed what your salary is worth, what your contract earns and what your company pays.

I built RupeeShift to put a number on that change. It started as a personal question about my own salary and turned into a tool that covers four very different situations: a subsidiary funded in dollars, an IT exporter, a freelancer and an employee paid in rupees. This post walks through the idea, the four scenarios and the one rule that ties them together.

All figures below are illustrative and use ₹85.60 per dollar as the April 2025 starting point.

## A flat number is not flat

A salary of ₹85,600 sounds identical in April 2025 and in April 2026. In dollars it is not. At ₹85.60 per dollar it is exactly $1,000 a month. At ₹95 it is $901.05.

The same arithmetic works in every direction, and it sets up one idea that runs through the whole project:

> **Break-even increment** = (new rate − old rate) ÷ old rate × 100
>
> = (95 − 85.60) ÷ 85.60 × 100 = **10.98%**

A rupee amount that grows by 10.98% is worth the same number of dollars as before. Anything lower is a real cut in dollar terms. Anything higher is a real raise. Who gains and who loses depends on which side of the exchange you sit on, which is why one calculator cannot serve everyone.

## Scenario 1: The Indian subsidiary

A foreign parent sends dollars each month to cover its Indian entity’s rupee costs. When the rupee weakens, the same rupee bill needs fewer dollars, so the parent’s treasury quietly saves money.

Take an annual rupee cost of ₹4,02,32,000. At ₹85.60 that is a $470,000 budget. Converted month by month at the actual average rates through the year, the parent sends about $456,100. That is roughly $13,900 saved, or about ₹11.9 lakh at the starting rate, with no renegotiation.

The renewal view matters just as much. If rupee costs grow 10% next year and the rate sits at ₹95, the bill becomes ₹4.43 Cr, or about $465,800. The Indian costs rose 10%, yet the parent’s dollar budget still falls slightly. Exchange-rate movement absorbed all of the cost growth, up to the 10.98% break-even.

## Scenario 2: The IT exporter

For a company that bills clients in dollars and pays salaries in rupees, the same movement works as a free tailwind. Large Indian IT firms report this every quarter as a currency effect.

A $1,000,000 contract is worth ₹8.56 Cr at ₹85.60 and ₹9.50 Cr at ₹95. Renewing it at exactly the same dollar value delivers ₹94 lakh more rupee revenue, an increase of 10.98% with no new client and no price rise. If the client also agrees to a 5% dollar increase, the rupee revenue grows 16.53%, because the commercial win and the currency gain compound.

The more useful question is who pays for the annual hike. A 12% raise on a ₹4.02 Cr payroll costs about ₹48 lakh. The ₹94 lakh currency gain on the flat contract is roughly twice that. In this example, the exchange rate alone funds the hike, which is the part earnings calls rarely spell out.

## Scenario 3: The freelancer

A freelancer billing $5,000 a month earns ₹4.28 lakh at ₹85.60 and ₹4.75 lakh at ₹95. That is a raise of 10.98% that no client ever approved.

When you convert matters. Converting each month at the average rate through FY 2025–26 added about ₹1.6 lakh over the year compared with the April rate. Holding every dollar and converting once in March at ₹92.35 would have added about ₹4.05 lakh. Holding dollars rewards patience in a year when the dollar keeps rising.

Negotiation compounds the effect. A 10% rate-card increase to $5,500 produces ₹5.23 lakh a month at ₹95, which is 22.08% more rupee income than the April baseline.

There is also a risk. If lifestyle spending adjusts to ₹5.23 lakh and the rate drifts back to ₹85.60, that same $5,500 is worth only about ₹4.71 lakh. RupeeShift shows this reversion case beside the upside so the gain is not mistaken for a permanent raise.

## Scenario 4: The employee paid in rupees

This is the scenario that started the project. Your employer bills a client in dollars for your work, and you receive a fixed rupee salary. When the dollar rises, your employer’s rupee revenue on your work rises with it. Your salary does not.

On a salary of ₹85,600, worth exactly $1,000 in April 2025, the dollar value fell to about $927 by March 2026. Across the full year, the salary lost roughly $355 in dollar terms without a single change on the payslip.

The raise you need is the break-even figure, and anything below it is a pay cut in real terms:

| Raise | New salary | Value at ₹95 | Against $1,000 |
| --- | --- | --- | --- |
| 0% | ₹85,600 | $901.05 | −9.89% |
| 5% | ₹89,880 | $946.11 | −5.39% |
| 10% | ₹94,160 | $991.16 | −0.88% |
| 10.98% | ₹95,000 | $1,000.00 | Break-even |
| 12% | ₹95,872 | $1,009.18 | +0.92% |
| 15% | ₹98,440 | $1,036.21 | +3.62% |

A 10% raise looks generous on paper and still leaves you slightly behind.

If you know what your employer bills for you, RupeeShift also shows a pass-through ratio. Suppose the billing rate is $3,000 a month. At ₹95 versus ₹85.60, the employer earns ₹28,200 more per month on the same work. A break-even raise costs the employer ₹9,400 a month. In this example the employer passes through one-third of the currency gain and keeps two-thirds.

## One increment, four meanings

Every scenario in RupeeShift has a renewal view with a slider for next year’s increment. The input is the same, but the same percentage means something different to each person:

| Scenario | Who gains from a stronger dollar | What the 10.98% line tells you |
| --- | --- | --- |
| Subsidiary | Parent company | Rupee cost growth up to this level keeps the dollar budget flat |
| IT exporter | Exporter | The currency gain that funds a salary hike of this size |
| Freelancer | Freelancer | The raise you already received before asking for anything |
| Rupee employee | Employer | The raise you need just to stay level in dollars |

Seen together, the pattern is simple. A rupee increment that looks generous is often just the exchange rate passing through, and one that looks modest can be a real loss for the person receiving it.

## How RupeeShift works

You pick a financial year and a scenario, then enter your own numbers: salary, contract value, annual cost or billing rate. The report rebuilds instantly with a month-by-month breakdown, charts, a savings summary and the renewal view with its sliders. Any table can be exported to Excel, and the layout works on a phone.

Exchange rates come from Frankfurter, a free API built on European Central Bank reference rates with daily history back to 1999. The app turns daily rates into monthly averages, the convention Indian accounting standard Ind AS 21 uses for income-statement items, and caches them for the session.

The official Indian benchmark is the rate published by FBIL and the Reserve Bank of India. The two sources can differ slightly, so figures in the app are indicative.

The interface is built with React, Vite and Tailwind CSS. Recharts draws the charts, Framer Motion handles animation and SheetJS produces the Excel files.

## What it does not tell you

RupeeShift measures one thing: the effect of the USD/INR rate on a fixed amount. It is not financial, tax or HR advice. Real compensation also depends on inflation, role changes and market pay, none of which the tool models.

The forward-looking rate is an assumption you set, not a forecast. A stronger dollar can also reverse. Treat every figure as a way to ask better questions in a salary review or a budget meeting, not as a final answer.

## Try it and help improve it

RupeeShift is live at [rupee-shift.vercel.app](https://rupee-shift.vercel.app). Pick the scenario closest to your situation, enter your own numbers and check what your next increment is worth in dollars.

The project is open source. The [repository link](https://github.com/nishadkindre/rupee-shift) is in the site footer, and issues, ideas and pull requests are welcome. If you spot a rate that looks off or a scenario I missed, tell me.
