<div align="center">

# 📈 Prebook Sales Projections

**Turns customer prebooks into sales projections with a year-over-year comparison**

<img src="https://img.shields.io/badge/NetSuite-SuiteScript%202.1-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/Suitelet-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/SuiteQL-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/Demand%20Planning-0F4C81?style=flat-square"/>

</div>

## Overview

Prebooks are orders customers place ahead of a season. On their own they are just a list of orders. This tool rolls them up into a projection by item, then compares the result to the same period last year, so sales and planning teams can see early whether demand is up or down and adjust production and purchasing in time.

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
| **Growth view** | Shows change in units and percent for each item |
| **Planning input** | Feeds the seasonal production plan with early demand signals |

## Business Impact

- Earlier, data-driven view of seasonal demand
- Fewer surprises in production and purchasing
- One shared projection for sales, planning and leadership

## Sample Code

[`src/SL_PrebookProjectionSample.js`](src/SL_PrebookProjectionSample.js) is a small Suitelet that compares this year's prebook quantity to last year's quantity by item, using sample data.

> The production solution is private. The sample uses synthetic data only.
