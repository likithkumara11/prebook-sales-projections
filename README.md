<div align="center">

# 📈 Prebook Sales Projections

**Turns customer prebooks into sales projections with a year-over-year comparison**

<img src="https://img.shields.io/badge/NetSuite-SuiteScript%202.1-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/Suitelet-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/SuiteQL-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/Demand%20Planning-0F4C81?style=flat-square"/>

</div>

![Prebook Sales Projections](docs/prebook-sales-projections.png)

<sub>Screens are recreated with fictional sample data. The production solution is private.</sub>

## Overview

Prebooks are orders customers place ahead of a busy season. They are the earliest signal of demand, but on their own they are just a long list of individual orders. Turning them into a forecast usually means exporting to a spreadsheet, totaling by item and lining the result up against last year by hand, which is slow and is often done too late to change the plan.

Prebook Sales Projections does that work inside NetSuite. It rolls prebooks up by item, compares each item to the same season last year, and shows the change in units and percent. Sales, planning and leadership can see within seconds which products are growing, which are slowing and which are new, while there is still time to adjust production and purchasing.

## Walkthrough

![Filtering the projection by item category](docs/prebook-sales-projections.gif)

Switch between item categories to see how each part of the range is trending against last year.

## How It Works

```mermaid
flowchart LR
  P[Customer Prebooks] --> R[Roll up by Item]
  L[Last Year Sales] --> C{Year-over-Year}
  R --> C
  C --> V[Projection View]
  V --> D[Production and Purchasing Decisions]
```

## Key Capabilities

| Capability | What it does |
|---|---|
| **Prebook roll-up** | Totals prebooked quantity and value by item for any season window |
| **Year-over-year** | Compares this season's prebooks to last season's actual sales |
| **Growth view** | Shows change in units and percent for each item, with new items labeled |
| **Filters** | Narrows the view by season, customer class and item category |
| **Summary tiles** | Totals this year, last year, overall change and how many items are growing |
| **Planning input** | Feeds the seasonal production plan with early demand signals |

## Benefits

**Earlier view of demand**
- Shows where the season is heading weeks before orders ship
- Growing and slowing items are visible at a glance, with no spreadsheet work

**Better production and purchasing decisions**
- Planning can increase output on growing items and cut back on slowing ones in time
- Purchasing can order materials based on real customer commitments, not guesses

**Less waste and fewer stockouts**
- Producing closer to real demand reduces leftover seasonal stock that has to be discounted
- Spotting strong demand early helps avoid running out during the peak

**One shared number for every team**
- Sales, planning and leadership look at the same projection, straight from NetSuite
- Meetings focus on decisions instead of comparing different spreadsheets

## Who Uses It

Sales leaders for account and season reviews, demand and production planners, purchasing, and leadership for seasonal go or no-go decisions.

## Sample Code

[`src/SL_PrebookProjectionSample.js`](src/SL_PrebookProjectionSample.js) is a small Suitelet that compares this year's prebook quantity to last year's quantity by item, using sample data.

> The production solution is private. The sample uses synthetic data only.
