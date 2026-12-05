# Order-to-cash tracker

A receivables and workflow tracker for a B2B services company: every order followed from the signed order form to the money in the bank, with the collections work and the billing mistakes visible on the way.

**Live demo:** https://cavivekgupta23-art.github.io/order-to-cash-tracker/

Built by [Vivek Gupta](https://github.com/cavivekgupta23-art) (Chartered Accountant, CFA Level III cleared) with Claude, as a case study for a CFO's-office role at a company that sells AI avatar clones and ad videos to brands. I designed the process, the controls and the rules; Claude wrote the page under review. **All data is fictional sample data**: five invented customers, seven orders and sixteen invoices for July to October 2026, in INR.

![Overview: headline figures and the nine-step workflow](docs/img/overview.png)

## The problem

In a young services company, order-to-cash usually lives in four places: order forms in a drive, invoices in the billing tool, payments in the bank statement and follow-ups in someone's WhatsApp. Nobody can answer three plain questions quickly:

1. **What is owed, by whom, and how late is it?**
2. **Who is doing what about each overdue invoice, and by when?**
3. **Where does our own billing go wrong**, so that customers have a reason to delay?

This tracker answers all three on one page, and is designed so the team types nothing into it.

## What it shows

| Tab | What you get |
|---|---|
| Overview | Order book, invoiced, collected, overdue, not yet due and the share of invoices billed right first time. The nine-step workflow with a live count at every step. The overdue invoices that need action today. |
| Orders & invoices | Each customer's billing and payment terms, order value against amount billed, and the invoice register with status worked out from due dates and receipts. |
| Billing issues | Every customer query on an invoice by type (PO missing, GSTIN mismatch, wrong entity, rate, quantity), days to resolve, and which customers query most. |
| Revenue tracker | Each invoice line posted to its revenue stream by month, excluding GST. Lines on an invoice with an open query are held back until the query closes. |
| Collections & follow-ups | Due against collected by month, ageing by customer (0-15, 16-30, 31-60, 61+ days), how customers reply to each reminder, the action queue and the full follow-up log. |
| Customers | A good, slow or bad payer rating for every customer, from written rules. |
| How it works | Where each tab would get its data in live use. |

![Collections: due against collected, ageing, reminder replies and the action queue](docs/img/collections.png)

## The workflow and its controls

| Step | What happens | Control |
|---|---|---|
| 1. Order placed | Order logged with the customer's own billing and payment terms | Terms come from one customer master, not from memory |
| 2. NDA signed | Customer signs the NDA for the order | **No invoice before the NDA.** An order without one shows "Waiting for NDA"; an invoice raised early is flagged "Invoiced before NDA" |
| 3. Invoiced as per terms | Billing raises invoices the way the terms say | Billed amount is checked against order value; "Billed above order" is flagged before the customer finds it |
| 4. Sent to customer | Invoice emailed to the customer's accounts team | Send date tracked against invoice date |
| 5. Customer queries | Queries logged by type against the invoice | "Billed right first time" rate; open queries are visible to everyone |
| 6. Posted to revenue tracker (automatic) | Each line posts to its revenue stream | Lines on a queried invoice are held, so disputed revenue is not reported as clean |
| 7. Due-date check (automatic) | What fell due against what came in | Collection rate by due month |
| 8. Follow-up (automatic) | Email and WhatsApp reminder the day after the due date, then every 5 days | Every reminder and reply is logged with a next step, an owner and a date |
| 9. Person steps in | Only when a customer asks for more time, or after 3 reminders with no reply | The account manager calls and records the new terms |

People are only asked to do the two things software cannot: agree new terms and make a direct call.

**Payer rating rules** (in `data/settings.json`, so finance can change them without touching code):

- **Good payer:** at least 60% of invoices that fell due were paid by the due date, and nothing is more than 7 days overdue.
- **Bad payer:** any invoice more than 30 days overdue, or three reminders on one invoice with no reply.
- **Slow payer:** everyone in between.

![Customers: payer rating and days past due, invoice by invoice](docs/img/customers.png)

## How it is built

```
index.html            the page: layout, the calculations and the charts
assets/dash-lite.js   loads the data files, runs the calculations, redraws the page
assets/theme.css      colours and spacing, light and dark
data/*.json           the seven sample files
docs/img/             screenshots
```

- **Raw records in, every figure derived.** The data files hold only source records: customers, orders, invoices, invoice lines, issues, follow-ups and one settings row. Nothing on the page is typed in. Outstanding amounts, ageing buckets, the collection rate, payer ratings, the action queue and the workflow counts are all calculated in the browser by eleven small named functions (`dash.calc(...)` in `index.html`), each with a plain description of what it works out. Change a receipt in `data/invoices.json` and every tab follows.
- **Plain JavaScript and D3**, no framework and no build step.
- The page was first built as a Claude data dashboard. This repository is a standalone copy of it: `assets/dash-lite.js` is a 70-line stand-in for the dashboard runtime it ran on.

## In live use

The sample files stand in for a daily job that would read the places a finance team already uses: signed order forms and NDAs in a shared drive, invoices from the billing software (for example Zoho Books or Tally), receipts from the bank statement, and queries, reminders and replies from the accounts inbox and WhatsApp Business. The "How it works" tab lists the source for every tab. That job is described, not built, in this repository.

## Run it

```
python -m http.server 8000
```

Then open http://localhost:8000. A local server is needed because the page loads the JSON files. D3 comes from a CDN, so the first load needs a connection.

© 2026 Vivek Gupta. Shared for review. Customer names, people and amounts are invented; any resemblance to a real business is accidental.
