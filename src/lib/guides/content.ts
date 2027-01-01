/**
 * Long-form guide content for informational SEO and AI/LLM citation.
 *
 * Guides are authored here as structured blocks (no MDX/build-config needed).
 * `src/app/guides/[slug]/page.tsx` renders them and emits Article + Breadcrumb
 * JSON-LD; `sitemap.ts` maps over `GUIDES` so new entries index automatically.
 *
 * Link to other pages inside p, ul, ol, table, and tip text with
 * `[label](/path)` (internal paths only; see `InlineText`).
 *
 * Dates are ISO (YYYY-MM-DD) so they can feed schema.org datePublished/Modified.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  /** A data table. The first column of each row is rendered as a row header. */
  | { type: "table"; head: string[]; rows: string[][] }
  /** A ready-to-send message the reader can copy (emails, WhatsApp texts). */
  | { type: "template"; label: string; text: string }
  | { type: "tip"; text: string };

export type Guide = {
  slug: string;
  title: string;
  /** Meta description + card summary; keep under ~155 chars. */
  description: string;
  datePublished: string;
  dateModified: string;
  body: Block[];
  /** Slugs of related guides, shown at the end of the article. */
  related?: string[];
  /** Slugs of related trade pages (`@/lib/trades/content`). */
  trades?: string[];
};

export const GUIDES: Guide[] = [
  {
    slug: "how-to-make-an-invoice-in-google-sheets",
    title: "How to Make an Invoice in Google Sheets (Free Template)",
    description:
      "Make an invoice in Google Sheets in 15 minutes: start from a template, add totals formulas, a status dropdown, a PDF export, and a simple invoice tracker.",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    related: ["how-to-make-an-invoice-in-excel", "how-to-make-an-invoice-in-google-docs", "free-invoice-template-vs-app"],
    trades: ["freelancers", "contractors", "consultants"],
    body: [
      {
        type: "p",
        text: "To make an invoice in Google Sheets, open a new spreadsheet (or copy a template from the Sheets template gallery), list your business and client details at the top, add one row per job with quantity and rate, and use formulas for the line totals, tax, and total due. Then download the sheet as a PDF and send the PDF instead of the spreadsheet.",
      },
      {
        type: "p",
        text: "Sheets has one big advantage over a Word file: it can also be your invoice log. A second tab can list every invoice you've sent, with a paid or unpaid status that changes color, so you see who owes you at a glance. This guide covers both the invoice itself and that tracker.",
      },
      { type: "h2", text: "How do you make an invoice in Google Sheets step by step?" },
      {
        type: "ol",
        items: [
          "Open Google Sheets and choose a template. From the template gallery, pick the invoice template (it sits in the Work section) and use File, then Make a copy, so the original stays clean. Or start with a blank sheet and build the layout below.",
          "Name the first tab \"Invoice\". Turn off gridlines under View, then Show, so it reads like a document.",
          "At the top, enter your business name, address, email, and phone, then \"INVOICE\", an invoice number such as INV-0042, the invoice date, and a specific due date.",
          "Add a \"Bill to\" block with the client's name, company, and address.",
          "Create a table with the headings Description, Qty, Rate, and Amount.",
          "Add one row per job or item, leaving a few spare rows inside the table.",
          "Under the table, add Subtotal, Tax, and Total due using the formulas in the next section.",
          "Add payment instructions and terms beneath the total.",
          "Download as a PDF with File, then Download, then PDF. Send the PDF to the client.",
        ],
      },
      { type: "h2", text: "Which Google Sheets formulas does an invoice need?" },
      {
        type: "p",
        text: "Assume headings are in row 12, items run from row 13 to row 22, Qty is column B, Rate is column C, and Amount is column D. The tax rate sits in its own cell, C25, formatted as a percentage, so you can change it per client.",
      },
      {
        type: "table",
        head: ["Cell", "What it shows", "Formula"],
        rows: [
          ["D13 (copy down)", "Line amount", "=B13*C13"],
          ["D13 (one-cell alternative)", "Line amounts for every row at once", "=ARRAYFORMULA(IF(B13:B22=\"\",\"\",B13:B22*C13:C22))"],
          ["D24", "Subtotal", "=SUM(D13:D22)"],
          ["D25", "Tax", "=ROUND(D24*C25,2)"],
          ["D26", "Total due", "=D24+D25"],
        ],
      },
      {
        type: "p",
        text: "The ARRAYFORMULA version goes in D13 only and fills the whole column, so adding a row never means copying a formula down. If only some items are taxable, add a \"Taxable?\" column and total just those rows with =SUMIF.",
      },
      {
        type: "tip",
        text: "Format Rate, Amount, and Total cells as currency so cents always show, and check the total against a calculator the first time you use a new sheet. One overwritten formula is the most common spreadsheet invoice error.",
      },
      { type: "h2", text: "What does a finished invoice look like?" },
      {
        type: "p",
        text: "Here's a worked example for a freelance web designer. The tax rate in C25 is 0% because this client is in a state where the work isn't taxed in this example. Check your own state's rules on what's taxable.",
      },
      {
        type: "table",
        head: ["Description", "Qty", "Rate", "Amount"],
        rows: [
          ["Homepage design, 1 page", "1", "$600.00", "$600.00"],
          ["Inner page layouts", "3", "$250.00", "$750.00"],
          ["Revision rounds beyond 2 (hours)", "2", "$75.00", "$150.00"],
          ["Subtotal", "", "", "$1,500.00"],
          ["Tax (0%)", "", "", "$0.00"],
          ["Total due by Jan 31, 2027", "", "", "$1,500.00"],
        ],
      },
      { type: "h2", text: "What should a Google Sheets invoice include?" },
      {
        type: "ul",
        items: [
          "Your business name and contact details, plus any tax or license number your trade or state requires.",
          "The client's name and billing address.",
          "A unique invoice number and the invoice date.",
          "A specific due date, such as \"Due January 31, 2027\", rather than only \"Net 30\".",
          "Itemized lines with quantities and rates so the client can check the math.",
          "Subtotal, any discount, tax, and the total due.",
          "How to pay: bank transfer details, a payment app handle, or a payment link. Our guide on [how to number invoices](/guides/how-to-number-invoices) covers the numbering.",
        ],
      },
      { type: "h2", text: "How do you track invoices in Google Sheets?" },
      {
        type: "p",
        text: "Add a second tab called \"Tracker\" with one row per invoice. It takes five minutes and saves you from rereading old emails to see who hasn't paid.",
      },
      {
        type: "table",
        head: ["Column", "What goes in it", "Tip"],
        rows: [
          ["A: Invoice #", "INV-0042", "Never reuse a number"],
          ["B: Client", "Rivera Design", "Keep spelling consistent"],
          ["C: Amount", "1500", "Format as currency"],
          ["D: Due date", "2027-01-31", "Format as a date"],
          ["E: Status", "Sent, Paid, or Overdue", "Use a dropdown (Insert, then Dropdown)"],
        ],
      },
      {
        type: "ul",
        items: [
          "Turn column E into a dropdown with the values Draft, Sent, Paid so you never mistype a status.",
          "Use Format, then Conditional formatting to shade a row green when E is \"Paid\".",
          "Add a second rule with a custom formula such as =AND($E2<>\"Paid\",$D2<TODAY()) to shade overdue rows red.",
          "Total what you're owed with =SUMIF(E:E,\"<>Paid\",C:C).",
        ],
      },
      { type: "h2", text: "Should you send the Google Sheet or a PDF?" },
      {
        type: "p",
        text: "Send a PDF. If you share the sheet itself, the client can edit it, see your other tabs, or look at a different version later. A PDF is a fixed record that looks the same on every device, and it can be forwarded to an accounts payable team as-is. Keep the editable sheet private and save each PDF with its invoice number in the filename.",
      },
      {
        type: "template",
        label: "Email or text to send with the PDF",
        text: "Hi [Name], thanks for working with us. Invoice [INV-0042] for [$1,500.00] is attached, due [January 31, 2027]. You can pay by [bank transfer / Zelle / check] using the details at the bottom of the invoice. Please include the invoice number in the payment note. Let me know if you have any questions!",
      },
      { type: "h2", text: "What are the limits of invoicing in Google Sheets?" },
      {
        type: "ul",
        items: [
          "No open tracking. Sheets can't tell you whether the client opened the PDF, so you can't tell \"never saw it\" from \"saw it, hasn't paid\".",
          "Manual status. You update the tracker yourself, and nothing reminds you to follow up.",
          "Copy-paste risk. Reusing last month's invoice tab makes it easy to leave an old number or client name behind.",
          "Awkward on a phone. Editing a grid on a small screen between jobs is slow, so invoices tend to wait until you're at a computer.",
        ],
      },
      {
        type: "p",
        text: "For a handful of invoices a month, a sheet is a perfectly good tool. It starts to cost you time when you invoice from job sites or spend evenings chasing payments.",
      },
      { type: "h2", text: "How does Invoiceflint handle the same job?" },
      {
        type: "p",
        text: "Invoiceflint does this from your phone. You add line items, quantities, rates, discounts, and tax, and it calculates totals and invoice numbers for you. You can send the invoice as a link, by email, on WhatsApp, or as a PDF, and you get a push notification when the client opens it. Each invoice moves through Draft, Sent, Viewed, and Paid, overdue ones stand out, and you can record payments as they arrive, so the tracker tab isn't needed. It's free to download, and you can create and preview unlimited invoices for free; sending beyond the free limit, extra templates, and automatic reminders come with Pro.",
      },
      {
        type: "p",
        text: "If you'd still like a spreadsheet-style starting point, try our free [invoice generator](/invoice-generator) or browse the [invoice templates](/invoice-templates).",
      },
    ],
  },
  {
    slug: "joist-app-pricing",
    title: "Joist App Pricing: What Each Plan Costs (2026)",
    description:
      "Joist costs $10, $17, $32, or $100 a month depending on the plan. See what each includes, the card and ACH fees, how financing works, and who needs which.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    related: ["joist-vs-invoice-simple", "how-to-write-an-estimate", "how-to-ask-for-a-deposit"],
    trades: ["contractors", "roofers", "painters"],
    body: [
      { type: "p", text: "The Joist app costs $10 a month for Basics, $17 for Pro, $32 for Elite, and $100 for Run when billed monthly, before promotions, as of December 2026. Paying annually gives you two months free. There is no longer a free plan, only a 14-day free trial that doesn't ask for a credit card." },
      { type: "p", text: "The plan price isn't the whole cost. If customers pay through Joist, you also pay 3.49% + $0.49 per card payment, or 1% (up to $15) for a bank transfer. Everything below comes from Joist's own pricing and payments pages, checked on December 22, 2026. We make Invoiceflint, a competing app, so check Joist's site before you decide." },
      { type: "h2", text: "How much does each Joist plan cost?" },
      { type: "table", head: ["Plan", "Monthly price", "Documents", "What it adds"], rows: [
        ["Basics", "$10", "5 a month", "Estimates, invoices, online payments, homeowner financing"],
        ["Pro", "$17", "Unlimited", "Your logo, document photos, client activity tracking, work orders"],
        ["Elite", "$32", "Unlimited", "Change orders, license and insurance details, business and sales reports, review tools"],
        ["Run", "$100", "Unlimited", "Jobs, scheduled visits, calendar sync, homeowner visit notifications"],
      ] },
      { type: "p", text: "When we checked, Joist was running a holiday sale: 25% off Basics, Pro, and Elite, and an introductory 50% off Run. Budget on the regular price, because that is what you should expect to pay once a promotion ends. An AI receptionist that answers missed calls is a separate add-on from $49 a month." },
      { type: "h2", text: "Is there a free version of Joist?" },
      { type: "p", text: "No. Joist's own FAQ says its free plan is no longer available. New users get a 14-day trial with access to all Run features, then have to pick a paid plan. Older articles that describe Joist as free are out of date." },
      { type: "h2", text: "What are Joist's payment processing fees?" },
      { type: "table", head: ["How the customer pays", "Fee", "On a $1,000 invoice", "On a $5,000 invoice"], rows: [
        ["Credit or debit card, online", "3.49% + $0.49", "$35.39", "$174.99"],
        ["Tap to Pay, in person", "2.79% + $0.49", "$28.39", "$139.99"],
        ["ACH bank transfer (US)", "1%, up to $15", "$10.00", "$15.00"],
        ["Buy now, pay later", "4.99% + $0.49", "$50.39", "$249.99"],
        ["Check or cash you collect yourself", "None", "$0", "$0"],
      ] },
      { type: "p", text: "Fees matter more than the subscription once jobs get bigger. One $5,000 invoice paid by card costs $174.99 in fees, more than ten months of Joist Pro. Joist lets you add online fees to the client's invoice, but surcharge rules vary by state and card network, so check them first." },
      { type: "tip", text: "For large invoices, ask for a bank transfer or check. The ACH cap means a $5,000 payment costs $15 instead of $174.99." },
      { type: "h2", text: "How does Joist financing work, and what does it cost?" },
      { type: "p", text: "Joist offers homeowners third-party financing of up to $100,000, and says funds can arrive in as little as one day. It is listed on every plan, including Basics. The homeowner applies with the lender rather than with you. Joist's pricing page doesn't list a contractor fee for financing, so ask Joist about any cost to you before you offer it on a quote." },
      { type: "p", text: "Financing is most useful on jobs a homeowner can't easily pay for at once: roofs, HVAC replacements, kitchens, and repipes. For smaller jobs, [a deposit](/guides/how-to-ask-for-a-deposit) and a clear due date usually do the job." },
      { type: "h2", text: "Which Joist plan do you need?" },
      { type: "ul", items: [
        "Basics, if you send five or fewer documents a month. Estimates and invoices are both documents, so an estimate plus its invoice may use two.",
        "Pro, if you quote every week. It is the first plan with unlimited documents and your own logo, so it's the realistic starting point for a full-time contractor.",
        "Elite, if you do remodels where the scope changes and need formal change orders, or you have to show license and insurance details.",
        "Run, if you need jobs and visits scheduled in the same app.",
      ] },
      { type: "h2", text: "What does Joist cost over a year?" },
      { type: "p", text: "Here is a worked example for a contractor on Pro who bills $60,000 a year, with half of it paid by card across 20 card payments:" },
      { type: "table", head: ["Cost", "Calculation", "Per year"], rows: [
        ["Joist Pro, billed monthly", "$17 × 12", "$204.00"],
        ["Card fees", "3.49% of $30,000, plus 20 × $0.49", "$1,056.80"],
        ["Total", "", "$1,260.80"],
      ] },
      { type: "p", text: "Moving those card payments to ACH would cut the fees to $300 or less, because each transfer costs 1% and never more than $15." },
      { type: "h2", text: "What are the alternatives to Joist?" },
      { type: "ul", items: [
        "Invoice Simple: $6.99, $14.99, or $21.99 a month, tiered by how many invoices you send. See [Joist vs. Invoice Simple](/guides/joist-vs-invoice-simple).",
        "Jobber: $49 a month for one user on Core, or $29 a month billed annually, with online booking and scheduling included.",
        "Housecall Pro: $79 a month for one user on Basic, or $59 a month billed annually, with scheduling and dispatch.",
        "Invoiceflint: our app, for contractors who only need estimates and invoices.",
      ] },
      { type: "h2", text: "When is Invoiceflint a better fit than Joist?" },
      { type: "p", text: "Invoiceflint suits you if you mainly send estimates and invoices, work where there's no signal, and collect payment by bank transfer, check, or cash. Clients accept estimates online, you convert them to invoices with one tap, and you're notified when an invoice is opened. It has one Pro plan with unlimited sending, and you can create and preview unlimited documents for free. It does not process card payments, offer financing, or handle change orders or scheduling. If you need those, choose Joist. The full side-by-side is on our [Joist comparison page](/compare/joist)." },
    ],
  },
  {
    slug: "joist-vs-invoice-simple",
    title: "Joist vs. Invoice Simple: Which Is Better for Trades?",
    description:
      "Joist or Invoice Simple? Compare plans, monthly limits, estimates, and financing, with picks for plumbers, drywall, flooring, and painting contractors.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-27",
    related: ["joist-app-pricing", "how-to-write-an-estimate", "free-invoice-template-vs-app"],
    trades: ["plumbers", "painters", "contractors"],
    body: [
      { type: "p", text: "Choose Joist if you quote home-improvement jobs and want homeowner financing, change orders, or unlimited documents for $17 a month. Choose Invoice Simple if you send only a few straightforward invoices a month and want the lowest starting price, $6.99. Both run on iPhone, Android, and the web, and both create estimates and take card payments." },
      { type: "p", text: "The main difference is what the price buys. Joist adds contractor tools as you move up. Invoice Simple mostly raises how many invoices you can send. Plan details below come from Joist's pricing page and Invoice Simple's US App Store listing, checked on December 22, 2026. We make Invoiceflint, which competes with both." },
      { type: "h2", text: "How do Joist and Invoice Simple compare?" },
      { type: "table", head: ["", "Joist", "Invoice Simple"], rows: [
        ["Lowest plan", "$10 a month: 5 documents", "$6.99 a month: 3 invoices"],
        ["Middle plan", "$17 a month: unlimited documents", "$14.99 a month: 10 invoices"],
        ["Unlimited invoices from", "$17 a month (Pro)", "$21.99 a month (Premium)"],
        ["Free plan", "No; 14-day trial", "No; free trial"],
        ["Estimates", "Yes, convert to invoices", "Yes"],
        ["Card payments", "Yes, all plans", "Yes, all plans"],
        ["Homeowner financing", "Yes, up to $100,000 through third parties", "Not listed"],
        ["Change orders", "Elite, $32 a month", "Not listed"],
        ["Photos on documents", "Pro and up", "Plus and up"],
        ["Scheduling", "Run, $100 a month", "Not listed"],
        ["Read receipts", "Client activity tracking from Pro", "Yes, all plans"],
      ] },
      { type: "p", text: "Prices are monthly billing before promotions. \"Not listed\" means the vendor's plan description doesn't mention it." },
      { type: "h2", text: "Which one is cheaper?" },
      { type: "p", text: "It depends on volume. Invoice Simple is cheaper at three invoices a month or fewer. Joist is cheaper once you need unlimited sending: $17 against $21.99, a difference of about $60 a year. Count your estimates too, because Joist's 5-document limit on Basics isn't limited to invoices." },
      { type: "table", head: ["What you send in a month", "Joist", "Invoice Simple"], rows: [
        ["3 invoices, no estimates", "Basics, $10", "Essentials, $6.99"],
        ["4 estimates and 4 invoices", "Pro, $17", "Plus, $14.99"],
        ["15 estimates and 12 invoices", "Pro, $17", "Premium, $21.99"],
      ] },
      { type: "h2", text: "How does Joist compare with Invoice Simple for a plumber?" },
      { type: "p", text: "For a plumber who sends estimates and invoices from a phone, Joist Pro is usually the better value. A normal week of call-outs goes past Invoice Simple's 10-invoice Plus limit, and financing helps when a repair turns into a water heater or a repipe. Invoice Simple makes sense for a plumber doing occasional side jobs. If you mostly need [plumbing invoices](/invoice-app/plumbers) written where there's no signal, look for an app that works offline." },
      { type: "h2", text: "Is Joist suitable for a drywall contractor?" },
      { type: "p", text: "Yes. Drywall is quoted by the sheet or by the square foot, often with the price changing once walls are opened, and Joist handles itemized estimates that turn into invoices. Pro covers a contractor who quotes often. Move to Elite only if general contractors expect formal change orders from you. A drywall repair business with a few small patches a month could start on Basics or on Invoice Simple Essentials." },
      { type: "h2", text: "Should a small flooring installer choose Joist or Invoice Simple?" },
      { type: "p", text: "Most flooring installers will get more from Joist. Whole-house flooring runs into thousands of dollars, so deposits and financing matter, and the estimate decides whether you win the job. Watch the card fees: at Joist's 3.49% + $0.49, a $6,000 floor paid by card costs $209.89, while a bank transfer costs at most $15." },
      { type: "h2", text: "Which is better for painters?" },
      { type: "p", text: "Painters who quote interiors and exteriors every week usually need unlimited documents and photos on the estimate, which means Joist Pro at $17 or Invoice Simple Premium at $21.99. If you finance large exteriors or want change orders, Joist is the clear choice. If you prefer something simpler, see our [invoice app for painters](/invoice-app/painters)." },
      { type: "h2", text: "What does each plan cost over a full year?" },
      { type: "p", text: "Monthly prices hide the yearly total, so here is the arithmetic: the monthly price times 12, before promotions and before any card fees. Annual billing on either app can lower these numbers, so check the current offer before you pay." },
      { type: "table", head: ["Plan", "Monthly price", "Twelve months"], rows: [
        ["Joist Basics", "$10", "$120"],
        ["Joist Pro", "$17", "$204"],
        ["Joist Elite", "$32", "$384"],
        ["Invoice Simple Essentials", "$6.99", "$83.88"],
        ["Invoice Simple Plus", "$14.99", "$179.88"],
        ["Invoice Simple Premium", "$21.99", "$263.88"],
      ] },
      { type: "p", text: "The two unlimited plans, Joist Pro and Invoice Simple Premium, differ by $59.88 over a year. That is a small gap next to a single job that Joist's financing or change orders help you win, and a large one if you only ever send a handful of simple invoices." },
      { type: "h2", text: "What do both apps leave out?" },
      { type: "ul", items: [
        "Neither has a free plan for ongoing use, only trials.",
        "Scheduling isn't included unless you pay for Joist Run. For booking and dispatch, compare Jobber and Housecall Pro.",
        "Card fees come on top of the subscription, so your real cost depends on how customers pay. See [what Joist really costs](/guides/joist-app-pricing) for worked examples.",
      ] },
      { type: "h2", text: "How do you choose in five minutes?" },
      { type: "ol", items: [
        "Count the estimates and invoices you sent last month.",
        "Decide whether you need financing or change orders. If yes, choose Joist.",
        "If you send three invoices or fewer, start with Invoice Simple Essentials.",
        "If you send more than ten invoices, compare the unlimited plans: Joist Pro at $17 and Invoice Simple Premium at $21.99.",
        "Use the free trial to send one real estimate, open it on a customer's phone, and see which one you'd be happy to send again.",
      ] },
      { type: "h2", text: "What should you do if you switch apps later?" },
      { type: "p", text: "Moving from one invoicing app to another is easier if you do it at a natural break, such as the start of a month or a quarter, rather than mid-job. A short checklist keeps your records clean:" },
      { type: "ol", items: [
        "Finish and send every open estimate from the old app, so clients are not asked to approve the same job twice.",
        "Leave unpaid invoices where they are until they are paid, and keep the old subscription active at least that long.",
        "Download or screenshot your client list, saved items, and tax rates before you cancel anything.",
        "Pick a starting number in the new app that continues your old sequence instead of restarting at 1. Our guide on [how to number invoices](/guides/how-to-number-invoices) explains why duplicate numbers cause trouble.",
        "Tell repeat clients that invoices will look different, using the message below.",
      ] },
      { type: "template", label: "Message to repeat clients after you switch invoicing apps", text: "Hi [Client name], a quick heads-up: I've moved my invoicing to a new app, so my next invoice will look a little different and come from a new link. The amount, my business name, and where to send payment haven't changed. If anything looks off when it arrives, just reply to this message and I'll sort it out. Thanks, [Your name]" },
      { type: "h2", text: "Where does Invoiceflint fit?" },
      { type: "p", text: "Invoiceflint is a third option if you want estimates and invoices without tiers. There's one Pro plan with unlimited sending, it works offline, clients accept estimates in their browser, and you're notified when they open an invoice. You can create and preview unlimited documents for free first. It doesn't take card payments, offer financing, or have a web version, so choose Joist or Invoice Simple if you need those. Compare directly: [Invoiceflint vs. Joist](/compare/joist) and [Invoiceflint vs. Invoice Simple](/compare/invoice-simple)." },
    ],
  },
  {
    slug: "how-to-make-an-invoice-in-excel",
    title: "How to Make an Invoice in Excel (Formulas + Example)",
    description:
      "Make an invoice in Excel or Google Sheets in 10 minutes: the exact layout, the formulas for totals and tax, a worked example, and the limits to know.",
    datePublished: "2026-12-21",
    dateModified: "2026-12-21",
    related: ["how-to-make-an-invoice-in-google-docs", "free-invoice-template-vs-app", "how-to-number-invoices", "how-to-make-an-invoice-in-google-sheets"],
    trades: ["freelancers", "contractors", "consultants"],
    body: [
      {
        type: "p",
        text: "To make an invoice in Excel, either start from one of Microsoft's free invoice templates or build your own: put your business details and the client's at the top, list each job as a row with quantity and rate, and use a formula to calculate each line, the subtotal, tax, and the total due. Then save the file as a PDF and send the PDF, not the spreadsheet.",
      },
      {
        type: "p",
        text: "The same layout and formulas work in Google Sheets, so everything below applies to both. If you'd rather start from a ready-made layout, Microsoft offers free Excel invoice templates (as of December 2026) that calculate totals automatically; building your own takes about ten minutes and gives you full control of the columns.",
      },
      { type: "h2", text: "How do you make an invoice in Excel step by step?" },
      {
        type: "ol",
        items: [
          "Open a blank workbook and rename the first sheet \"Invoice\". Turn off gridlines (View, then uncheck Gridlines) so it looks like a document.",
          "In the top rows, type your business name, address, email, and phone. Add your logo if you have one.",
          "Add \"INVOICE\", your invoice number (for example INV-0042), the invoice date, and a specific due date.",
          "Add a \"Bill to\" block with the client's name, company, and address.",
          "Create a table with four column headings: Description, Qty, Rate, Amount.",
          "Fill in one row per job or item. In the Amount column, multiply quantity by rate (formulas below).",
          "Below the table, add Subtotal, Tax, and Total due, each with its own formula.",
          "Add payment instructions and your terms under the total, then save a copy as a PDF (File, then Save As, then choose PDF).",
        ],
      },
      { type: "h2", text: "Which formulas does an Excel invoice need?" },
      {
        type: "p",
        text: "You need only three. Assume your table headings are in row 12, your items start in row 13, and you leave room for ten items (rows 13 to 22). Amount is column D, Qty is column B, and Rate is column C.",
      },
      {
        type: "table",
        head: ["Cell", "What it shows", "Formula"],
        rows: [
          ["D13 (copy down to D22)", "Line amount", "=B13*C13"],
          ["D24", "Subtotal", "=SUM(D13:D22)"],
          ["D25", "Sales tax at 7%", "=ROUND(D24*0.07,2)"],
          ["D26", "Total due", "=D24+D25"],
        ],
      },
      {
        type: "p",
        text: "To avoid typing the tax rate into a formula, put it in its own cell (say C25, formatted as a percentage) and use =ROUND(D24*C25,2). Then changing the rate for a different client means changing one cell. Format the Rate, Amount, and Total cells as currency so cents always show.",
      },
      {
        type: "tip",
        text: "Leave blank rows inside the SUM range. A blank Qty gives an Amount of 0, so unused rows don't change the total, and you never have to rewrite the formula when you add an item.",
      },
      { type: "h2", text: "What does a finished Excel invoice look like?" },
      {
        type: "p",
        text: "Here's a filled-in example for a freelance photographer, with the formula results as the client would see them. Sales tax is 7% and applies only to the printed album, because the shoot itself is a service in this example. Check your own state's rules on which items are taxable.",
      },
      {
        type: "table",
        head: ["Description", "Qty", "Rate", "Amount"],
        rows: [
          ["Family portrait session, 2 hours", "2", "$150.00", "$300.00"],
          ["Edited digital photos", "25", "$8.00", "$200.00"],
          ["Printed 10x10 album", "1", "$120.00", "$120.00"],
          ["Subtotal", "", "", "$620.00"],
          ["Sales tax (7% on album)", "", "", "$8.40"],
          ["Total due by Jan 20, 2027", "", "", "$628.40"],
        ],
      },
      {
        type: "p",
        text: "In this example the tax cell would be =ROUND(D15*0.07,2), pointing at just the taxable row rather than the whole subtotal. If most of your lines are taxable, it's simpler to add a \"Taxable?\" column and use =SUMIF to total only the rows marked Yes.",
      },
      { type: "h2", text: "What should an Excel invoice include?" },
      {
        type: "ul",
        items: [
          "Your business name and contact details, and a tax or license number if your trade or state requires one.",
          "The client's name and billing address.",
          "A unique invoice number and the invoice date.",
          "A specific due date, such as \"Due January 20, 2027\", rather than just \"Net 30\".",
          "Itemized lines with quantities and rates so the client can check the math.",
          "Subtotal, any discount, tax, and the total due.",
          "How to pay: bank transfer details, a payment app handle, or a payment link.",
        ],
      },
      { type: "h2", text: "How do you number and organize Excel invoices?" },
      {
        type: "p",
        text: "Number invoices in a simple sequence and never reuse a number. The most common mistake with spreadsheet invoices is opening last month's file, editing it, and saving over it, which destroys your record of what you billed.",
      },
      {
        type: "ol",
        items: [
          "Keep one blank master file called \"Invoice template\" that you never edit directly.",
          "For each job, use Save As and name the file with the number, client, and date, for example \"INV-0042 Rivera 2026-12-21\".",
          "Export a PDF of every invoice you send and store both the PDF and the spreadsheet in a folder per year.",
          "Keep a second sheet or a separate workbook listing each invoice number, client, amount, date sent, and date paid.",
        ],
      },
      { type: "h2", text: "Should you send the Excel file or a PDF?" },
      {
        type: "p",
        text: "Send a PDF. A spreadsheet can be changed by accident (or on purpose), can look different on a phone, and may show your formulas or hidden sheets. A PDF is a fixed record that looks the same on every device, and clients can forward it to their accounts payable team without opening Excel.",
      },
      {
        type: "template",
        label: "Email or text to send with the PDF",
        text: "Hi [Name], thanks for working with us. Invoice [INV-0042] for [$628.40] is attached, due [January 20, 2027]. You can pay by [bank transfer / Zelle / check] using the details at the bottom of the invoice. Please put the invoice number in the payment note. Let me know if you have any questions!",
      },
      { type: "h2", text: "What are the downsides of invoicing in Excel?" },
      {
        type: "ul",
        items: [
          "No tracking. Excel can't tell you whether the client opened the invoice, so you can't tell \"not seen\" from \"seen but not paid\".",
          "Manual status. You have to update paid and unpaid yourself, and overdue invoices don't flag themselves.",
          "Formula errors. One overwritten formula or a missed row can change a total without any warning. Always check the total against a calculator before sending.",
          "Awkward on a phone. Editing a spreadsheet on a small screen between jobs is slow, so invoices often wait until you're back at a computer.",
          "No reminders. Following up on late payments is entirely on you.",
        ],
      },
      {
        type: "p",
        text: "None of that matters much at five invoices a month. Spreadsheets start to hurt when you send more of them, invoice from the field, or spend time chasing payments.",
      },
      { type: "h2", text: "How does Invoiceflint compare with an Excel invoice?" },
      {
        type: "p",
        text: "Invoiceflint does the same job from your phone: you add line items, quantities, rates, discounts, and tax, and it calculates the totals and invoice numbers for you. You can send the invoice as a link, by email, on WhatsApp, or as a PDF, and you get a push notification when the client opens it. Each invoice is marked Draft, Sent, Viewed, or Paid, overdue ones stand out, and you can record payments as they arrive. Invoiceflint is free to download, and you can create and preview unlimited invoices for free; sending beyond the free limit, extra templates, and automatic reminders come with Pro.",
      },
      {
        type: "p",
        text: "If you like the spreadsheet approach, our [free invoice generator](/invoice-generator) and [invoice templates](/invoice-templates) give you a ready-made layout without building formulas yourself.",
      },
    ],
  },
  {
    slug: "how-to-make-an-invoice-in-google-docs",
    title: "How to Make an Invoice in Google Docs (Free Template)",
    description:
      "To make an invoice in Google Docs, build a table of line items and totals. Get the steps, a copy-ready layout, and what Docs can't do for you.",
    datePublished: "2026-12-14",
    dateModified: "2026-12-14",
    related: ["free-invoice-template-vs-app", "how-to-number-invoices", "how-to-make-an-invoice-in-google-sheets", "how-to-make-an-invoice-in-excel"],
    trades: ["freelancers", "handymen", "graphic-designers"],
    body: [
      {
        type: "p",
        text: "To make an invoice in Google Docs, open a blank document, add your business details and a unique invoice number at the top, build a table with columns for description, quantity, rate, and amount, then type the total and your payment terms underneath. Save it as a master copy, and use File > Make a copy for each new client.",
      },
      {
        type: "p",
        text: "It's free and takes about 15 minutes the first time. The catch is that Google Docs won't add up your totals or number your invoices for you, so every invoice is a little manual work. Below are the steps, a layout you can copy, a worked example, and a plain look at when Docs stops being the right tool.",
      },
      { type: "h2", text: "How do you make an invoice in Google Docs step by step?" },
      {
        type: "ol",
        items: [
          "Create a new document at docs.google.com. If your account's template gallery shows an invoice layout, you can start there; a blank document works just as well and gives you more control.",
          "Type your business name, address, phone, and email at the top. Add your logo with Insert > Image if you have one.",
          "Add the word INVOICE, a unique invoice number, the invoice date, and a specific due date.",
          "Add a Bill To block with your client's name, company, and address or email.",
          "Insert a table (Insert > Table) with four columns: Description, Qty, Rate, Amount. Make one row per line item, plus a header row.",
          "Under the table, add Subtotal, Tax if you charge it, and Total due. Do the arithmetic yourself and double-check it.",
          "Add payment instructions and terms: how to pay, the due date, and any late fee you've agreed on.",
          "Save the file as a master template. For each job, make a copy, rename it with the invoice number, update the details, and download it as a PDF (File > Download > PDF Document).",
        ],
      },
      { type: "h2", text: "What should a Google Docs invoice include?" },
      {
        type: "p",
        text: "Copy this layout into a blank document and replace the brackets. It covers everything clients and bookkeepers look for.",
      },
      {
        type: "template",
        label: "Invoice layout to paste into Google Docs",
        text: "[Your Business Name]\n[Street address, City, State ZIP]\n[Phone] | [Email]\n\nINVOICE #[0042]\nInvoice date: [December 14, 2026]\nDue date: [December 28, 2026]\n\nBill to:\n[Client name]\n[Client company or address]\n\nDescription | Qty | Rate | Amount\n[Service or item] | [1] | [$0.00] | [$0.00]\n\nSubtotal: [$0.00]\nTax ([6]%): [$0.00]\nTotal due: [$0.00]\n\nHow to pay: [bank transfer, Zelle, check payable to...]. Please include invoice #[0042].\nTerms: Payment due within [14] days. [Late fee, if agreed.]",
      },
      { type: "h2", text: "What does a finished invoice look like?" },
      {
        type: "p",
        text: "Here's the table section of a freelance designer's invoice. The numbers are an example, not a price guide. Notice that the hours line shows both quantity and rate, so the client can check the math, and that a deposit already paid is subtracted at the bottom.",
      },
      {
        type: "table",
        head: ["Description", "Qty", "Rate", "Amount"],
        rows: [
          ["Logo design, 3 concepts", "1", "$450.00", "$450.00"],
          ["Revision rounds (hours)", "3", "$60.00", "$180.00"],
          ["Business card layout", "1", "$120.00", "$120.00"],
          ["Total", "", "", "$750.00"],
          ["Deposit received Dec 1", "", "", "-$250.00"],
          ["Balance due Dec 28, 2026", "", "", "$500.00"],
        ],
      },
      { type: "h2", text: "How do you handle tax, discounts, and deposits?" },
      {
        type: "p",
        text: "Put each one on its own line under the subtotal, in the order the client would calculate it, so the total is easy to verify. Because Docs won't calculate for you, work it out on your phone's calculator and round to the cent.",
      },
      {
        type: "ul",
        items: [
          "Tax: show the rate and the amount, for example 'Sales tax (6%): $45.00'. If only parts of the job are taxable, such as materials but not labor, say which. Rules differ by state and country, so check with your tax authority or accountant.",
          "Discounts: list them as a negative line with a reason, such as 'Repeat-client discount: -$50.00'.",
          "Deposits: subtract any amount already paid and label the final line Balance due, as in the example above, so the client never pays twice.",
          "Late fees: only include one if you agreed to it in advance, and state it in the terms line.",
        ],
      },
      { type: "h2", text: "How do you keep Google Docs invoices organized?" },
      {
        type: "p",
        text: "The biggest risk with a document-based system is losing track of who has paid. Two habits fix most of it. First, save every PDF with the invoice number, client, and date in the file name, such as INV-0042 Smith 2026-12-14.pdf, and keep them in one folder per year. Second, keep a simple tracking sheet in Google Sheets with one row per invoice:",
      },
      {
        type: "table",
        head: ["Column", "Example", "Why it helps"],
        rows: [
          ["Invoice #", "0042", "Matches the PDF and the payment memo"],
          ["Client", "Smith Co.", "Lets you filter by client"],
          ["Amount", "$750.00", "Feeds your income totals"],
          ["Date sent / Due date", "Dec 14 / Dec 28", "Shows what's overdue"],
          ["Status", "Sent, Paid, Overdue", "Tells you who to follow up with"],
          ["Date paid", "Dec 20", "Gives you records for tax time"],
        ],
      },
      { type: "h2", text: "Is a Google Docs invoice acceptable to clients?" },
      {
        type: "p",
        text: "Yes. Clients care about the information on an invoice, not the software that made it: who billed them, for what, how much, by when, and how to pay. A clean PDF with those details is accepted by most clients. If you're registered for sales tax or VAT, or your client's accounts department has its own requirements, such as a purchase order number, include those details too.",
      },
      { type: "h2", text: "Should you use Google Docs or Google Sheets for invoices?" },
      {
        type: "p",
        text: "If you want the totals calculated for you, use Sheets. Sheets supports formulas, so a SUM in the Amount column and a multiplication in each row means you only type quantities and rates. Docs gives you better-looking text and layout, but its tables don't calculate, so you add everything by hand.",
      },
      {
        type: "table",
        head: ["", "Google Docs", "Google Sheets"],
        rows: [
          ["Totals calculated automatically", "No", "Yes, with formulas"],
          ["Layout and text formatting", "Easier", "Fiddlier, built on cells"],
          ["Risk of math mistakes", "Higher", "Lower, if formulas are set up correctly"],
          ["Best for", "Occasional invoices with a few lines", "Invoices with many lines or tax"],
        ],
      },
      { type: "h2", text: "What are the downsides of invoicing in Google Docs?" },
      {
        type: "p",
        text: "Docs is a word processor, not an invoicing tool, so a few jobs stay manual. For one or two invoices a month, that's fine. As the count grows, these gaps add up:",
      },
      {
        type: "ul",
        items: [
          "No automatic numbering. You change the invoice number by hand each time, and it's easy to skip or repeat one. Our guide to numbering invoices shows a format that avoids this.",
          "No payment tracking. Nothing tells you which invoices are paid, unpaid, or overdue unless you keep a separate list.",
          "No view notifications. You won't know if the client opened the PDF you emailed.",
          "No reminders. Following up on late invoices is on you.",
          "Easy to edit the wrong file. Reusing one master file can leave a previous client's details or amounts in a new invoice.",
        ],
      },
      { type: "tip", text: "Before you send, check three things: the invoice number is new, the client's name is correct, and the total matches the line items. These three slips cause most of the awkward follow-up emails." },
      { type: "h2", text: "How do you send a Google Docs invoice?" },
      {
        type: "p",
        text: "Download the finished invoice as a PDF so the layout can't shift and the client can't accidentally edit it, then attach it to an email or share it by text. Don't send a link to the editable Doc itself. Here's a short message you can reuse:",
      },
      {
        type: "template",
        label: "Email or text to send with the PDF",
        text: "Hi [Name], thanks for [the project / having us out]. Invoice #[0042] for [$500.00] is attached, due [December 28]. You can pay by [method] — details are at the bottom of the invoice. Please include the invoice number with your payment. Let me know if you have any questions!",
      },
      { type: "h2", text: "How does Invoiceflint compare with a Google Docs invoice?" },
      {
        type: "p",
        text: "If a Docs template is working for you, keep using it. If you're tired of retyping details and adding up totals, Invoiceflint is a free-to-download iPhone and Android app that does those parts for you. You enter line items, quantities, rates, and tax, and it calculates the totals and handles invoice numbers. You then send the invoice as a link, by email, on WhatsApp, or as a PDF. Clients open it in any browser without installing anything, you get a push notification when they view it, and each invoice moves through Draft, Sent, Viewed, and Paid so you can see who owes you at a glance.",
      },
      {
        type: "p",
        text: "You can create and preview unlimited invoices for free. Pro adds unlimited sending, all 14 templates, automatic payment reminders, signatures, and attachments. If you want to try the format first, the [free invoice generator](/invoice-generator) and [trade-specific invoice templates](/invoice-templates) on this site follow the same layout as the one above.",
      },
    ],
  },
  {
    slug: "how-much-to-charge-for-handyman-work",
    title: "How Much to Charge for Handyman Work (2026 Rates)",
    description:
      "Handyman rates run about $50–$150 per hour, with flat prices for common jobs. See 2026 rates, minimums, and a sample invoice to price your work.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    related: ["how-to-write-an-estimate", "how-to-invoice-labor-and-materials", "how-much-to-charge-for-lawn-mowing"],
    trades: ["handymen", "carpenters", "contractors"],
    body: [
      {
        type: "p",
        text: "Handyman labor typically runs $50 to $150 per hour in the US, according to Angi's 2026 pricing data, and many handymen charge a flat price for well-defined jobs instead. Independent handymen usually land at the lower end of that range, and companies with employees, insurance, and overhead charge more.",
      },
      {
        type: "p",
        text: "Those are national benchmarks, not your price. Below are 2026 hourly and flat-rate ranges, how minimum charges work, a formula for setting your own rate, a sample invoice, and a message to send customers. Figures are as of December 2026 and vary a lot by city.",
      },
      { type: "h2", text: "What is the average handyman hourly rate?" },
      {
        type: "p",
        text: "Published 2026 sources disagree, so use them as a range rather than a rule. Most are written by software vendors and trade blogs, not government data.",
      },
      {
        type: "table",
        head: ["Source (2026)", "What it reports"],
        rows: [
          ["Angi", "$50–$150 per hour nationally; average project cost about $407 across 103,764 verified projects; most handymen have a minimum call-out fee that covers the first hour"],
          ["Housecall Pro", "Hourly and flat-rate pricing guide; recommends billing costly parts separately"],
          ["Trade blogs (various)", "Independents often cited at roughly $50–$80 per hour and handyman companies at $75–$125 per hour"],
        ],
      },
      {
        type: "p",
        text: "Location is the biggest swing factor. Several guides note that high-cost states such as California, New York, Massachusetts, Connecticut, and Hawaii have the highest handyman rates, and emergency or same-day work is often quoted at $120 to $200 per hour.",
      },
      { type: "h2", text: "How much should I charge for common handyman jobs?" },
      {
        type: "p",
        text: "For jobs you can predict, a flat price is easier for customers to approve than an open-ended hourly rate. These ranges are pulled from 2026 guides and differ by source, so check them against local competitors:",
      },
      {
        type: "table",
        head: ["Job", "Typical flat price (labor)", "Note"],
        rows: [
          ["TV mounting", "$75–$250", "Sources range from $75–$200 to $120–$250; wiring, in-wall cable runs, and the bracket cost extra"],
          ["Faucet replacement", "$100–$300", "Angi cites $100–$300; one guide goes up to $800 when parts and complex plumbing are included"],
          ["Drywall patch", "$75–$250", "Only one source gives a figure; depends on hole size, texture matching, and painting"],
          ["Minimum service call", "$75–$200", "Typically one to two hours of labor"],
        ],
      },
      { type: "h2", text: "Should I charge hourly or a flat rate?" },
      {
        type: "table",
        head: ["Method", "Best for", "Watch out for"],
        rows: [
          ["Flat rate", "Repeatable jobs like mounting a TV, swapping a faucet, or hanging a door", "Underquoting a job that hides problems behind a wall"],
          ["Hourly", "Open-ended repairs, punch lists, and troubleshooting", "Customers watching the clock; you earn less as you get faster"],
          ["Hourly with a minimum", "Small one-off visits", "Make the minimum clear before you arrive"],
        ],
      },
      {
        type: "p",
        text: "A common approach is a flat price for jobs you have done many times, hourly for anything uncertain, and a minimum charge on every visit.",
      },
      { type: "h2", text: "How do I work out my own handyman rate?" },
      {
        type: "p",
        text: "Start with your costs, not the market. One widely shared formula is (monthly expenses + the income you want) divided by billable hours. The numbers below are examples; use yours:",
      },
      {
        type: "ol",
        items: [
          "Add your monthly business costs: vehicle, tools, insurance, phone, software. Example: $1,800.",
          "Add the pay you want after those costs. Example: $5,000.",
          "Estimate billable hours. You will not bill every hour you work, because driving, quoting, and buying materials take time. Example: 100 billable hours a month.",
          "Divide: ($1,800 + $5,000) ÷ 100 = $68 per hour.",
          "Compare with local rates. $68 sits inside the $50–$150 national range and near the independent range of roughly $50–$80, so it is realistic.",
        ],
      },
      {
        type: "tip",
        text: "Many handymen charge a trip fee or a minimum of one to two hours. Short jobs still cost you drive time and setup, so state the minimum in your quote.",
      },
      { type: "h2", text: "How do I charge for materials?" },
      {
        type: "p",
        text: "List materials on their own lines instead of folding them into labor. That makes the invoice easier to trust and harder to dispute. Many handymen add a markup to cover shopping time and the risk of returns; one 2026 worked example applies 30% to a $40 bracket, but there is no standard figure, so set a markup you can explain. Keep receipts for anything costly. Our guide on invoicing labor and materials shows how to lay this out.",
      },
      { type: "h2", text: "What does a handyman invoice look like?" },
      {
        type: "p",
        text: "Here is an example invoice for a half-day job. The prices are illustrative:",
      },
      {
        type: "table",
        head: ["Item", "Qty", "Rate", "Amount"],
        rows: [
          ["Mount 55-inch TV on wall, hide cable in wall", "1", "$150.00", "$150.00"],
          ["Replace kitchen faucet (labor)", "1", "$140.00", "$140.00"],
          ["Patch and prime drywall hole, hallway", "1", "$95.00", "$95.00"],
          ["Materials: bracket, cable kit, patch compound (at cost + 30%)", "1", "$78.00", "$78.00"],
          ["Total due within 7 days", "", "", "$463.00"],
        ],
      },
      { type: "h2", text: "How do I quote a handyman job to a customer?" },
      {
        type: "template",
        label: "Handyman quote message",
        text: "Hi [Name], thanks for reaching out. Here is my quote for the work at [address]:\n- [Mount TV and hide cables]: [$150]\n- [Replace kitchen faucet]: [$140] labor, plus the faucet if I supply it\n- Materials billed at cost plus [30]%, with receipts available\nMy minimum for any visit is [$100]. You can review and accept this quote here: [link]. If I find something unexpected once I start, I will tell you before doing extra work.",
      },
      { type: "h2", text: "What factors change what I should charge?" },
      {
        type: "ul",
        items: [
          "Where you work: rates in large coastal cities run well above rural areas, so look at what local handymen post, not just national averages.",
          "Job complexity: a job that needs special tools, a ladder, or working in a tight space deserves a higher price than a simple swap.",
          "Licensing limits: many states restrict how much electrical, plumbing, or structural work an unlicensed handyman can do or bill for, so check your state's rules before quoting those jobs.",
          "Urgency: same-day and emergency calls are often priced at a premium, commonly $120 to $200 per hour in 2026 guides.",
          "Customer type: landlords and property managers who send repeat work may get a small discount in return for steady volume.",
          "Your insurance and warranty: if you stand behind your work, that cost belongs in your rate.",
        ],
      },
      { type: "h2", text: "What should a handyman invoice include?" },
      {
        type: "ul",
        items: [
          "Your business name, contact details, and a unique invoice number.",
          "The customer's name and the address where the work was done.",
          "The date of service and a plain description of each job.",
          "Labor and materials on separate lines, with your hourly rate or flat price shown.",
          "Sales tax if your state taxes repair labor or materials, which differs by state. Check with your state's tax agency.",
          "A due date and how the customer can pay.",
        ],
      },
      { type: "h2", text: "How Invoiceflint helps with handyman invoices" },
      {
        type: "p",
        text: "In Invoiceflint, a [handyman invoice app](/invoice-app/handymen), you can save your common jobs, such as TV mounting, faucet swaps, and your minimum call-out, as items with your own rates. Then build a quote or invoice from your phone in a few taps. Send it as a link, by email, or on WhatsApp; the customer can view or accept it in a web browser without installing an app, and an accepted estimate converts to an invoice with one tap. You get a notification when it is opened, and Invoiceflint Pro can send automatic email reminders when payment runs late.",
      },
    ],
  },
  {
    slug: "how-to-invoice-a-client",
    title: "How to Invoice a Client: A Step-by-Step Guide",
    description:
      "Learn how to invoice a client step by step: what to include, how to send it from your phone, and how to follow up so you get paid on time.",
    datePublished: "2026-06-01",
    dateModified: "2026-12-13",
    related: ["invoice-payment-terms", "how-to-follow-up-on-unpaid-invoice", "can-you-send-an-invoice-through-zelle-venmo-cash-app", "how-to-make-an-invoice-in-google-docs"],
    trades: ["freelancers", "handymen", "consultants"],
    body: [
      {
        type: "p",
        text: "To invoice a client, list the work you did with a rate and total for each line, add your invoice number, the date, a clear due date, and your payment instructions, then send it the same day the work is finished. A complete invoice sent promptly is the single biggest factor in getting paid on time.",
      },
      {
        type: "p",
        text: "This guide walks through what to put on an invoice, a worked example with real line items, how to send it, and how to follow up if the due date passes. It works whether you use a [free invoice template](/invoice-templates) or an app like Invoiceflint.",
      },
      { type: "h2", text: "What should an invoice include?" },
      {
        type: "p",
        text: "A complete invoice removes any ambiguity about who owes what, and by when. At a minimum, include the following:",
      },
      {
        type: "ul",
        items: [
          "Your business name and contact details (and logo, if you have one).",
          "The client's name and billing details.",
          "A unique invoice number so both sides can reference it later.",
          "The invoice date and a clear due date (for example, 'Net 15' or 'Due July 1').",
          "An itemized list of work or products, with quantity, rate, and line total.",
          "Subtotal, any tax, and the final total amount due.",
          "Accepted payment methods and instructions.",
        ],
      },
      { type: "h2", text: "How do you invoice a client step by step?" },
      {
        type: "ol",
        items: [
          "Confirm the details before you write anything: the client's legal or billing name, the right email address, and whether they need a purchase order number on the invoice.",
          "List each item of work or product with a short, specific description. 'Replaced kitchen faucet' is better than 'Labor'.",
          "Set the quantity and rate for each line so the totals calculate correctly.",
          "Add any applicable tax and confirm the grand total.",
          "Set clear payment terms. A specific due date gets paid faster than 'due on receipt'.",
          "Add payment instructions: who to pay, how, and any reference the client should include.",
          "Send the invoice as soon as the work is delivered, while it's still fresh.",
          "Track whether the client has opened it, and follow up politely if the due date passes.",
        ],
      },
      { type: "h2", text: "What does a finished invoice look like?" },
      {
        type: "p",
        text: "Here is a simple example for a small home-repair job. Notice that every line says what was done, the totals are shown, and the due date is a real date rather than a vague phrase.",
      },
      {
        type: "table",
        head: ["Description", "Qty", "Rate", "Amount"],
        rows: [
          ["Replace kitchen faucet (labor)", "2 hrs", "$75.00", "$150.00"],
          ["Faucet, supply lines, and fittings", "1", "$68.00", "$68.00"],
          ["Haul away old fixture", "1", "$25.00", "$25.00"],
          ["Subtotal", "", "", "$243.00"],
          ["Sales tax on materials (example rate: 6%)", "", "", "$4.08"],
          ["Total due", "", "", "$247.08"],
        ],
      },
      {
        type: "p",
        text: "Above the table, the invoice carries your name and contact details, the client's name, invoice number (for example, INV-0042), the invoice date, and a due date such as 'Due: 15 days after the invoice date'. Below it, add how to pay. The tax rate here is only an example; use whatever rate applies where you work, and check whether your labor is taxable locally.",
      },
      { type: "h2", text: "How soon should you send an invoice?" },
      {
        type: "p",
        text: "As soon as the work is done, ideally the same day. Clients are most willing to pay while the result is fresh, and a quick invoice also puts your job at the top of their inbox instead of the bottom of next month's pile. For long projects, invoice in stages: a deposit up front, milestone invoices as you go, and a final invoice on completion. That keeps any single invoice small and easy to approve.",
      },
      { type: "h2", text: "What payment terms should you use?" },
      {
        type: "table",
        head: ["Situation", "Suggested terms", "Why"],
        rows: [
          ["Small one-off job for a household", "Due on receipt or within 7 days", "The client is right there and can pay by card, transfer, or app immediately."],
          ["Repeat client or small business", "Net 15", "Gives them time to process it without letting it drift."],
          ["Larger business or accounts payable team", "Net 30", "Common in their process; build it into your cash-flow plan."],
          ["Big or custom project", "Deposit up front, balance on completion", "Covers your materials and reduces the risk of non-payment."],
        ],
      },
      {
        type: "p",
        text: "Whatever you choose, write the actual due date on the invoice. For more detail, see the guide on [invoice payment terms](/guides/invoice-payment-terms).",
      },
      { type: "h2", text: "How do you send an invoice?" },
      {
        type: "p",
        text: "Email with a PDF attached is the traditional route, and it still works. Many people also send a link, or a short message on WhatsApp or text with the invoice attached. Pick the channel your client actually reads. If you send by email, put the invoice number and amount in the subject line so it's easy to find later, and keep the message short.",
      },
      {
        type: "template",
        label: "Email to send with the invoice",
        text: "Subject: Invoice INV-0042 for $247.08, due [date]\n\nHi [Client name],\n\nThanks for having me out to replace the kitchen faucet. Invoice INV-0042 for $247.08 is attached. It's due on [date].\n\nYou can pay by [payment method and details]. Please include the invoice number as the reference.\n\nLet me know if you have any questions.\n\nThanks,\n[Your name]\n[Phone]",
      },
      { type: "h2", text: "What if the client doesn't pay on time?" },
      {
        type: "p",
        text: "Start with a short, friendly reminder that references the invoice number and the amount. Most late payments are simple oversights, not refusals. If there's still no response, follow up again with a firmer tone and offer an easy way to pay. Our guide on [following up on unpaid invoices](/guides/how-to-follow-up-on-unpaid-invoice) has ready-to-send messages for each stage.",
      },
      { type: "h2", text: "Common mistakes when invoicing a client" },
      {
        type: "ul",
        items: [
          "Vague line items such as 'Services' that invite questions and delays.",
          "No due date, or only 'due on receipt' for a large amount.",
          "Missing payment instructions, so the client has to ask how to pay.",
          "Sending the invoice weeks after the work, once the client has moved on.",
          "Reusing or skipping invoice numbers, which makes your records hard to reconcile.",
          "Never checking whether the client opened the invoice.",
        ],
      },
      {
        type: "tip",
        text: "Keep a copy of every invoice you send, plus a record of when each one was paid. You'll need them for bookkeeping and taxes.",
      },
      { type: "h2", text: "How does Invoiceflint help you invoice a client?" },
      {
        type: "p",
        text: "In Invoiceflint, you build an invoice on your phone from a client list and saved items, and totals, tax, and invoice numbers are handled for you. You can send it as a link, by email, on WhatsApp, or as a PDF. Clients open it in a web browser, with no app or account needed. You get a notification when it's viewed, and every invoice moves through Draft, Sent, Viewed, and Paid so you can see what needs a follow-up. Invoiceflint Pro can also send automatic email reminders when payment runs late.",
      },
    ],
  },
  {
    slug: "estimate-vs-invoice",
    title: "Estimate vs. Invoice: What's the Difference?",
    description:
      "Estimate vs. invoice: an estimate proposes a price before work starts, an invoice asks for payment. See a side-by-side example and when to send each.",
    datePublished: "2026-06-01",
    dateModified: "2026-11-07",
    related: ["how-to-write-an-estimate", "invoice-vs-purchase-order", "invoice-vs-receipt", "invoice-vs-bill"],
    trades: ["contractors", "painters", "electricians"],
    body: [
      {
        type: "p",
        text: "An estimate is a price proposal you send before work begins, and an invoice is a request for payment you send once work is agreed or delivered. An estimate asks the client to say yes; an invoice asks the client to pay.",
      },
      {
        type: "p",
        text: "The two documents look alike because they carry the same details: your business, the client, line items, and a total. What changes is the purpose, the timing, and what happens next. Mixing them up can mean a client who thinks they've been billed for a job they haven't approved, or a job done with no written price to point back to.",
      },
      { type: "h2", text: "What is an estimate?" },
      {
        type: "p",
        text: "[An estimate](/guides/how-to-write-an-estimate) (often called a quote) tells the client what you expect a job to cost so they can decide whether to hire you. It usually includes the scope of work, itemized costs, assumptions, and an expiry date. No payment is due from an estimate, and it doesn't count as income in your books until the work is done and billed.",
      },
      { type: "h2", text: "What is an invoice?" },
      {
        type: "p",
        text: "An invoice is a formal request for payment. It includes a unique invoice number, an issue date, a due date, payment terms, and the total owed. Because it records a completed or agreed sale, it's the document your bookkeeping, your tax records, and your client's accounts-payable team all rely on.",
      },
      { type: "h2", text: "What are the differences between an estimate and an invoice?" },
      {
        type: "table",
        head: ["", "Estimate", "Invoice"],
        rows: [
          ["Purpose", "Propose a price and win the job", "Request payment for work"],
          ["When you send it", "Before work starts", "After work is agreed or delivered (or in stages)"],
          ["Client's next step", "Accept or decline", "Pay by the due date"],
          ["Has a due date?", "No — it has an expiry date instead", "Yes"],
          ["Numbered?", "Optional, usually its own sequence (EST-001)", "Yes, unique and sequential (INV-001)"],
          ["Counts as a sale?", "No", "Yes, for your records"],
          ["Can the total change?", "Yes, if scope or costs change (tell the client first)", "Should match what was agreed or delivered"],
        ],
      },
      { type: "h2", text: "Is an estimate the same as a quote?" },
      {
        type: "p",
        text: "In everyday use the words are interchangeable, but some trades draw a line. An estimate is often a best guess that can move if the job turns out different from what you expected. A quote or fixed bid is usually a firm price for a defined scope. Whichever word you use, state clearly on the document whether the price is fixed or approximate, and what would cause it to change. Rules about whether estimates are binding vary by state and by trade, so check your local requirements if you work in a regulated field such as home improvement.",
      },
      { type: "h2", text: "When should you send an estimate and when should you send an invoice?" },
      {
        type: "ul",
        items: [
          "Send an estimate when a client asks 'how much will this cost?' before committing.",
          "Send an invoice once the estimate is approved and you've started or finished the work, depending on your payment terms.",
          "For long projects, send one estimate up front, then invoice in stages: a deposit, milestone payments, and a final balance.",
          "For small repeat jobs the client already trusts, you can skip the estimate and go straight to an invoice.",
        ],
      },
      { type: "h2", text: "What does the same job look like as an estimate and as an invoice?" },
      {
        type: "p",
        text: "Here's a small bathroom faucet replacement, first as an estimate and then as the invoice sent after the job. Notice the invoice reflects what actually happened, including one change the client approved on site.",
      },
      {
        type: "table",
        head: ["Line item", "Estimate (before)", "Invoice (after)"],
        rows: [
          ["Labor: replace faucet, 2 hrs @ $90", "$180.00", "$180.00"],
          ["Faucet (customer-selected)", "$120.00", "$120.00"],
          ["Replace shutoff valves (added on site, approved by client)", "—", "$65.00"],
          ["Disposal of old fixture", "$15.00", "$15.00"],
          ["Total", "$315.00", "$380.00"],
          ["Status line", "Valid for 14 days. Not a request for payment.", "Invoice INV-0042. Due in 15 days."],
        ],
      },
      {
        type: "tip",
        text: "If the final price will be higher than the estimate, tell the client and get a yes in writing (a text or email works) before you do the extra work. Then the invoice has no surprises.",
      },
      { type: "h2", text: "How do you turn an estimate into an invoice?" },
      {
        type: "ol",
        items: [
          "Get a clear yes from the client, ideally a written approval or online acceptance, and note the date.",
          "Copy the line items, client details, and totals from the estimate into a new invoice so nothing is retyped incorrectly.",
          "Add or adjust any approved changes, such as extra materials or additional hours.",
          "Give it a new invoice number from your invoice sequence, not the estimate's number.",
          "Add the due date, payment terms, and the ways the client can pay.",
          "Send it, and if you took a deposit, show it as a payment received so the balance due is right.",
        ],
      },
      {
        type: "template",
        label: "Message to send with the invoice",
        text: "Hi [Client name], thanks for approving the estimate for [job]. The work is done, and your invoice for $[total] is attached (it includes the [approved change] we discussed on site). It's due on [date]. Let me know if you have any questions.",
      },
      { type: "h2", text: "What should be on each document?" },
      {
        type: "ul",
        items: [
          "On both: your business name and contact details, the client's name, a clear description of the work, itemized prices, and the total.",
          "Estimate only: scope and assumptions, an expiry date, and a way for the client to accept.",
          "Invoice only: a unique invoice number, issue date, due date, payment terms, accepted payment methods, and any deposit already paid.",
        ],
      },
      { type: "h2", text: "What are common mistakes with estimates and invoices?" },
      {
        type: "ul",
        items: [
          "Sending an invoice for work the client hasn't approved yet, which can start an argument before the job does.",
          "Using the same number sequence for both, which leaves gaps and duplicates in your invoice list.",
          "Leaving the estimate open-ended with no expiry date, so a price from months ago can resurface after your costs go up.",
          "Not recording changes in writing, so the final invoice doesn't match the estimate and the client questions it.",
          "Forgetting to subtract a deposit from the invoice total.",
        ],
      },
      { type: "h2", text: "How does Invoiceflint handle estimates and invoices?" },
      {
        type: "p",
        text: "In Invoiceflint you create estimates and invoices from the same simple form, send either by link, email, WhatsApp, or PDF, and clients view and respond in any browser without installing anything. Clients can accept an estimate online, and when one is approved you can convert it to an invoice with one tap: the line items, client, and totals carry over, so you only change what's different. Invoiceflint also shows you when a client has opened the document and whether an invoice is Draft, Sent, Viewed, or Paid. The app is free to download, and you can create and preview unlimited estimates and invoices before deciding whether you need Pro for sending.",
      },
    ],
  },
  {
    slug: "get-paid-faster-as-a-freelancer",
    title: "How to Get Paid Faster as a Freelancer: 9 Habits",
    description:
      "How to get paid faster as a freelancer: nine habits, from invoicing the same day to deposits and reminder timing, plus a worked example and message templates.",
    datePublished: "2026-06-01",
    dateModified: "2026-12-08",
    related: ["how-to-follow-up-on-unpaid-invoice", "invoice-payment-terms", "can-you-send-an-invoice-through-zelle-venmo-cash-app", "how-to-charge-late-fees"],
    trades: ["freelancers", "graphic-designers", "web-developers", "photographers"],
    body: [
      {
        type: "p",
        text: "To get paid faster as a freelancer, send the invoice the day you finish, give it a specific due date, make paying a one-step action, and follow up on a set schedule instead of when you remember. Most late payments come from vague terms, buried invoices, and awkward follow-up, and all three are fixable.",
      },
      {
        type: "p",
        text: "This guide covers nine habits in the order they happen on a project, shows how one project changes with and without them, and gives you messages you can copy. None of it requires a bigger client or a lawyer.",
      },
      { type: "h2", text: "Why do clients pay freelancers late?" },
      {
        type: "p",
        text: "Usually it isn't malice. Clients pay late because the invoice arrived days after the work, the due date was unclear, they couldn't tell how to pay, the invoice landed in spam or got buried in a thread, or approval sits with someone who never saw it. Each of those is a process problem on your side of the table, which means you can fix it without changing clients.",
      },
      { type: "h2", text: "How can freelancers get paid faster? Nine habits" },
      { type: "h3", text: "1. Agree on payment terms before you start" },
      {
        type: "p",
        text: "Put the rate, the due date rule, and the payment method in writing before any work begins: an email that says 'I'll invoice on delivery, due 7 days after the invoice date, payable by bank transfer' is enough. Agreeing up front is far easier than negotiating after the work is done, and it gives you something to point to later.",
      },
      { type: "h3", text: "2. Ask for a deposit on larger projects" },
      {
        type: "p",
        text: "A deposit filters out clients who are not serious and covers your costs while you work. A common structure is 50% to start and 50% on delivery, or thirds on milestones for longer projects. Our guide on [how to ask for a deposit](/guides/how-to-ask-for-a-deposit) has wording you can reuse.",
      },
      { type: "h3", text: "3. Invoice the day you deliver" },
      {
        type: "p",
        text: "Every day you wait to send the invoice is a day added to the payment date, and the client's goodwill is highest right when they receive the work. Send the invoice the same day, ideally from your phone so you don't wait until you're back at a desk.",
      },
      { type: "h3", text: "4. Use a specific due date, not 'due on receipt'" },
      {
        type: "p",
        text: "'Due on receipt' has no date, so it never feels overdue. Write the actual date, such as 'Due December 22', or a clear rule like 'Net 7'. A specific date gives the client a deadline and gives you an unambiguous moment to follow up. Our [payment terms guide](/guides/invoice-payment-terms) compares Net 7, Net 15, Net 30, and due on receipt.",
      },
      { type: "h3", text: "5. Make it obvious how to pay" },
      {
        type: "p",
        text: "Put the accepted methods and the exact details at the bottom of the invoice, not in a separate email. If you accept bank transfer, include the account details. If you take payment through a payment app, include the handle or link and say whether the client should add a note with the invoice number. Fewer questions mean fewer delays.",
      },
      { type: "h3", text: "6. Send it where the client will actually see it" },
      {
        type: "p",
        text: "Email works for most business clients, but some contacts live in text or WhatsApp. Ask which they prefer, send it there, and address it to the person who approves payment, which in a company is often accounts payable rather than your day-to-day contact. Include the invoice number and amount in the subject line so it can be found later.",
      },
      { type: "h3", text: "7. Know whether the invoice was opened" },
      {
        type: "p",
        text: "Not knowing whether a client saw your invoice is what makes follow-up uncomfortable. If you can see it was opened but not paid, a polite reminder is clearly appropriate. If it was never opened, it probably went to spam or to the wrong person, so resend it or ask for the right contact. Invoiceflint notifies you the moment a client opens an invoice.",
      },
      { type: "h3", text: "8. Follow up on a schedule" },
      {
        type: "p",
        text: "Decide your follow-up rhythm once and stick to it, so it stops being an emotional decision. A simple schedule is below.",
      },
      {
        type: "table",
        head: ["When", "Action", "Tone"],
        rows: [
          ["3 days before the due date", "Short heads-up with the invoice attached again", "Helpful"],
          ["On the due date", "Brief note that payment is due today, with how to pay", "Neutral"],
          ["3 days after", "Reminder with invoice number, amount, and original due date", "Friendly"],
          ["10 days after", "Ask directly whether anything is blocking payment and name a payment date", "Firm but polite"],
          ["30 days after", "Final notice; apply any late fee already in your terms; pause new work", "Formal"],
        ],
      },
      { type: "h3", text: "9. Put a late fee in your terms, and use it sparingly" },
      {
        type: "p",
        text: "A late fee only works if it was stated before the work started. Many freelancers include one on the invoice and waive it for good clients who pay a few days late, which keeps the relationship while preserving leverage. Check the rules where you operate before charging one; our late fees guide walks through the basics.",
      },
      { type: "h2", text: "What does this look like on a real project?" },
      {
        type: "p",
        text: "Here is one hypothetical $2,400 website design project handled two ways. The numbers are illustrative, not from a study.",
      },
      {
        type: "table",
        head: ["Step", "Ad hoc approach", "With the habits above"],
        rows: [
          ["Before work", "Verbal agreement on price", "Email confirming rate, 50% deposit, Net 7"],
          ["Deposit", "None", "$1,200 invoiced and paid before design starts"],
          ["Final invoice", "Sent a week after delivery", "$1,200 sent the day of delivery"],
          ["Due date", "'Due on receipt'", "Due 7 days after the invoice date"],
          ["Payment details", "Client asks by email", "Bank details and payment link on the invoice"],
          ["Follow-up", "One awkward message after a month", "Three scheduled, friendly reminders"],
          ["Money still at risk after delivery", "$2,400", "$1,200"],
        ],
      },
      {
        type: "p",
        text: "You can't promise a client will pay on a particular day. What the second column does is shrink the amount at risk, remove the excuses, and turn a late payment into a clear, documented follow-up.",
      },
      { type: "h2", text: "What should I say in a payment reminder?" },
      {
        type: "template",
        label: "Friendly reminder, 3 days overdue",
        text: "Hi [Name], a quick reminder that invoice #[number] for $[amount] was due on [date]. I've attached it again, and you can pay by [method and details]. If something is holding it up, let me know and I'll help sort it out. Thanks, [Your name]",
      },
      {
        type: "template",
        label: "Firmer follow-up, 10 days overdue",
        text: "Hi [Name], invoice #[number] for $[amount] is now 10 days past its [date] due date. Could you confirm today when I can expect payment? If there's a problem with the invoice, tell me and I'll fix it right away. Thanks, [Your name]",
      },
      {
        type: "tip",
        text: "Always reply in the same thread as the original invoice and restate the invoice number and amount. It saves the client from searching and makes your message easy to forward to whoever approves payment.",
      },
      { type: "h2", text: "What if a client still won't pay?" },
      {
        type: "ol",
        items: [
          "Check the basics first: was the invoice delivered, opened, and sent to the right person?",
          "Ask for a specific payment date rather than a general update, and offer a payment plan if cash flow is the issue.",
          "Pause further work until the balance is settled, as your terms allow.",
          "Send a final written notice that references your agreed terms and any late fee.",
          "For larger amounts, look at the options where you live, such as small claims court. Rules and limits vary by location, so check your local court's website.",
        ],
      },
      { type: "h2", text: "How does Invoiceflint help you get paid faster?" },
      {
        type: "p",
        text: "Invoiceflint is built around the habits above. You can create and send an invoice from your phone right after the job, with a due date and tax set up for you. Send it by link, email, WhatsApp, or PDF, and get a push notification when the client opens it. Each invoice shows its status (Draft, Sent, Viewed, or Paid), so you know whether to wait or follow up, and you can record payments as they come in.",
      },
      {
        type: "p",
        text: "Invoiceflint Pro, which starts with a free trial, adds automatic email payment reminders before, on, and after the due date, so the follow-up schedule above runs without you remembering it. Invoiceflint is free to download, and you can create and preview unlimited invoices without paying.",
      },
    ],
  },
  {
    slug: "free-invoice-template-vs-app",
    title: "Free Invoice Template vs. Invoice App: Which Should You Use?",
    description:
      "Free invoice template or invoice app? Compare cost, time per invoice, and payment tracking, plus a decision table and a checklist for using a template.",
    datePublished: "2026-06-01",
    dateModified: "2026-11-03",
    related: ["joist-vs-invoice-simple", "how-to-invoice-a-client", "how-to-number-invoices", "how-to-make-an-invoice-in-excel"],
    trades: ["freelancers", "handymen", "cleaners"],
    body: [
      {
        type: "p",
        text: "Use a free invoice template if you send only a few invoices a month and don't need to know when a client opens or pays them. Switch to an invoice app once invoicing is routine, you bill from job sites on your phone, or you've lost track of who still owes you money.",
      },
      {
        type: "p",
        text: "Both options can produce a professional, legally complete invoice. The real difference is everything around the document: numbering, math, sending, and following up. This guide compares the two honestly, gives you a quick decision table, and shows how to use a free template well if that's the right choice for you today.",
      },
      { type: "h2", text: "What's the difference between an invoice template and an invoice app?" },
      {
        type: "p",
        text: "An invoice template is a pre-formatted document, usually a Word or Google Docs file, an Excel or Google Sheets spreadsheet, or a fillable PDF. You copy it, type in the client and line items, save it as a PDF, and attach it to an email yourself. Each invoice is a separate file, and the template has no memory of what you sent before.",
      },
      {
        type: "p",
        text: "An invoice app is software that stores your business details, clients, and saved items, then builds each invoice from them. It numbers invoices for you, calculates tax and totals, sends the invoice, and keeps a status history (draft, sent, viewed, paid) so you can see what's outstanding without opening a single file.",
      },
      { type: "h2", text: "Template vs. app: side-by-side comparison" },
      {
        type: "table",
        head: ["", "Free template", "Invoice app"],
        rows: [
          ["Upfront cost", "$0", "Often free to download; advanced features usually need a paid plan"],
          ["Invoice numbering", "Manual; easy to skip or repeat a number", "Automatic and sequential"],
          ["Totals and tax", "Typed by hand, or spreadsheet formulas you maintain", "Calculated every time"],
          ["Client details", "Retyped or copied from an old invoice", "Saved once, picked from a list"],
          ["Sending", "Export a PDF, then attach it to an email or message", "Send from the app by email, link, or messaging app"],
          ["Know if the client opened it", "No", "Many apps show when an invoice is viewed"],
          ["Who still owes you", "You keep a separate list or spreadsheet", "Unpaid and overdue invoices are listed for you"],
          ["Estimate to invoice", "Copy and edit the estimate file", "Usually converted with a tap or a click"],
          ["Works on your phone", "Awkward; templates are built for a desktop", "Built for it, if it's a mobile app"],
          ["Design control", "Full control if you're comfortable editing documents", "Limited to the layouts the app offers"],
        ],
      },
      { type: "h2", text: "When is a free invoice template good enough?" },
      {
        type: "ul",
        items: [
          "You send fewer than about five invoices a month, so manual steps don't add up.",
          "Most of your clients pay on the spot or within days, so chasing payments isn't a problem.",
          "You work at a desk and are comfortable in Word, Excel, Google Docs, or Google Sheets.",
          "You want full control over the design, or a client requires a specific format.",
          "You're testing a side business and don't want to commit to any tool yet.",
        ],
      },
      { type: "h2", text: "When should you switch to an invoice app?" },
      {
        type: "ul",
        items: [
          "You've sent two invoices with the same number, or had to guess which number comes next.",
          "A client said they never got your invoice, and you had no way to check.",
          "You finish jobs on site and end up invoicing at night from a laptop, or forget to invoice at all.",
          "You send estimates first and retype them as invoices once the client agrees.",
          "You keep a separate spreadsheet just to track who has paid.",
          "You charge sales tax and have caught a math mistake after sending.",
        ],
      },
      { type: "h2", text: "Quick decision table" },
      {
        type: "table",
        head: ["Your situation", "Best fit", "Why"],
        rows: [
          ["1 to 4 invoices a month, desk-based, clients pay quickly", "Free template", "Little repeated work and nothing to chase"],
          ["5 or more invoices a month", "Invoice app", "Numbering, retyping, and tracking start costing real time"],
          ["You invoice from job sites or your truck", "Mobile invoice app", "Send before you leave, while the job is fresh"],
          ["You send estimates before most jobs", "Invoice app with estimates", "Avoid retyping approved estimates into invoices"],
          ["Clients often pay late", "Invoice app with reminders", "See who opened the invoice and follow up on time"],
          ["A client needs a custom format", "Template, for that client", "Match their requirements exactly"],
        ],
      },
      { type: "h2", text: "How much time does a template really cost?" },
      {
        type: "p",
        text: "Nobody tracks this, so try a quick estimate with your own numbers. Say an invoice from a template takes 15 minutes: finding the last invoice number, copying the file, retyping the client's address and line items, checking the math, exporting a PDF, and writing the email. If an app cuts that to 3 minutes, you save 12 minutes per invoice. At 20 invoices a month, that's 240 minutes, or 4 hours. At a $50 hourly rate, that's $200 of your time every month, before counting any late payments you catch sooner.",
      },
      {
        type: "p",
        text: "Your numbers will differ. The point is to compare the cost of an app plan against your own hourly rate, not against $0. If you send only three invoices a month, the template probably wins. If you send 30, it almost certainly doesn't.",
      },
      { type: "h2", text: "How to use a free invoice template the right way" },
      {
        type: "p",
        text: "If a template is the right call, these steps prevent the most common problems:",
      },
      {
        type: "ol",
        items: [
          "Keep one master template and never overwrite it. Make a copy for every new invoice.",
          "Name each file with the number, client, and date, for example INV-0042_Smith_2026-11-03.pdf, so you can find it later.",
          "Keep a simple log of invoice numbers (a single spreadsheet column is enough) and check it before you use the next number.",
          "Use formulas in a spreadsheet template so line totals, tax, and the grand total calculate themselves. Double-check them the first time.",
          "Always send a PDF, never the editable Word or Sheets file, so the layout and amounts can't change.",
          "Put a clear due date and your payment methods on the invoice itself, not just in the email.",
          "Add a column to your log for the date paid, and review unpaid invoices every week.",
        ],
      },
      { type: "h3", text: "What every invoice template should include" },
      {
        type: "ul",
        items: [
          "The word Invoice and a unique invoice number",
          "Invoice date and payment due date",
          "Your business name, contact details, and logo",
          "Client name and billing address",
          "Line items with description, quantity, rate, and amount",
          "Subtotal, any discount, tax rate and amount, and total due",
          "Payment terms (for example, Net 15) and accepted payment methods",
          "A short thank-you note or job reference",
        ],
      },
      { type: "h3", text: "A ready-to-send email for a template invoice" },
      {
        type: "p",
        text: "Templates don't send themselves, so here is a short message to paste into your email with the PDF attached:",
      },
      {
        type: "template",
        label: "Email to send with a PDF invoice",
        text: "Subject: Invoice INV-0042 from [Your Business] (due [Due Date])\n\nHi [Client Name],\n\nThanks again for choosing [Your Business]. Attached is invoice INV-0042 for [short job description], totaling [Amount], due by [Due Date].\n\nYou can pay by [payment methods]. Please include the invoice number with your payment.\n\nIf you have any questions about the invoice, just reply to this email.\n\nThank you,\n[Your Name]\n[Phone]",
      },
      {
        type: "tip",
        text: "Ask the client to reply with a quick 'got it.' With a template, that reply is the only way you'll know the invoice arrived.",
      },
      { type: "h2", text: "Is there a middle ground?" },
      {
        type: "p",
        text: "Yes: an [online invoice generator](/invoice-generator). You fill in a form in your browser and download a finished PDF, so the layout and math are done for you, but you still number, send, and track invoices yourself. It's a good step up from a word processor if you invoice occasionally. Invoiceflint has a free invoice generator on its website (no sign-up, and drafts stay in your browser) plus free editable invoice templates for more than 20 trades, from plumbers to photographers.",
      },
      { type: "h2", text: "How Invoiceflint fits in" },
      {
        type: "p",
        text: "Invoiceflint is an invoice and estimate app for iPhone and Android, free to download. It numbers invoices and calculates discounts, tax, and totals for you, keeps a client list and saved items so repeat invoices take seconds, and turns an approved estimate into an invoice with one tap. You can send by link, email, WhatsApp, or PDF, and clients open it in any browser without installing anything.",
      },
      {
        type: "p",
        text: "Each invoice moves through Draft, Sent, Viewed, and Paid, and you get a notification when a client opens it, which answers the question a template never can. Being upfront about the limits: creating unlimited drafts is free, while unlimited sending, viewed alerts, all 14 templates, and automatic payment reminders come with Invoiceflint Pro, which starts with a free trial. If you invoice only now and then, the free web generator may be all you need.",
      },
    ],
  },
  {
    slug: "invoice-payment-terms",
    title: "Invoice Payment Terms Explained: Net 30, Due on Receipt",
    description:
      "What Net 7, Net 30, due on receipt, and other invoice payment terms mean, which get you paid fastest, and the exact wording to put on your invoice.",
    datePublished: "2026-10-31",
    dateModified: "2026-12-16",
    related: ["how-to-charge-late-fees", "how-to-follow-up-on-unpaid-invoice", "how-to-ask-for-a-deposit"],
    trades: ["consultants", "freelancers", "contractors"],
    body: [
      {
        type: "p",
        text: "Invoice payment terms are the part of an invoice that says when you expect to be paid and how. \"Net 30\" means the full amount is due 30 days after the invoice date, and \"due on receipt\" means the client should pay as soon as they get it.",
      },
      {
        type: "p",
        text: "Clear terms are one of the simplest ways to get paid on time: they set a deadline, give you a fair point to follow up, and head off the awkward \"when did you need this by?\" conversation. Below you'll find what each common term means, which one fits which client, a worked example with real dates, and wording you can copy.",
      },
      { type: "h2", text: "What are the most common invoice payment terms?" },
      {
        type: "table",
        head: ["Term", "What it means", "Typical use"],
        rows: [
          ["Due on receipt", "Payment is expected as soon as the client receives the invoice.", "Small jobs and one-off customers"],
          ["Net 7", "Payment is due 7 days after the invoice date.", "Freelancers and trades who want fast payment"],
          ["Net 15", "Payment is due 15 days after the invoice date.", "Small business clients"],
          ["Net 30", "Payment is due 30 days after the invoice date.", "Larger companies with accounts payable teams"],
          ["Net 60 / Net 90", "Payment is due 60 or 90 days after the invoice date.", "Large enterprises and some public-sector clients"],
          ["EOM (end of month)", "Payment is due at the end of the month the invoice is issued.", "Clients who pay suppliers in a monthly batch"],
          ["50% upfront", "Half is paid before work starts, the balance on completion.", "Projects, custom work, and jobs with expensive materials"],
          ["2/10 Net 30", "A 2% discount if paid within 10 days; otherwise the full amount is due in 30.", "Encouraging early payment from business clients"],
        ],
      },
      { type: "h2", text: "What does \"Net 30\" actually mean?" },
      {
        type: "p",
        text: "\"Net\" refers to the net amount, the full invoice total with no discount. \"Net 30\" counts 30 calendar days from the invoice date (our [due date calculator](/tools/invoice-due-date-calculator) does the counting), not from the day the work finished and not from the day the client opened the email. That is why sending the invoice promptly matters: every day you wait is a day added to the deadline.",
      },
      {
        type: "p",
        text: "Here is how the same invoice, dated Tuesday, November 3, 2026, lands under different terms:",
      },
      {
        type: "table",
        head: ["Term", "Due date", "Days you wait"],
        rows: [
          ["Due on receipt", "November 3 (the day it is received)", "0"],
          ["Net 7", "November 10", "7"],
          ["Net 15", "November 18", "15"],
          ["Net 30", "December 3", "30"],
          ["EOM", "November 30", "27"],
        ],
      },
      { type: "h2", text: "Which payment terms should you use?" },
      {
        type: "p",
        text: "Shorter terms generally get paid sooner. A good rule is to use the shortest term your client will accept without a fight, and to match it to how they pay.",
      },
      {
        type: "table",
        head: ["Who you are billing", "Suggested terms", "Why"],
        rows: [
          ["Homeowner or individual", "Due on receipt or Net 7", "They pay personally and have no payment cycle to wait for."],
          ["Small business", "Net 7 or Net 15", "The owner can usually approve payment right away."],
          ["Larger company", "Ask for theirs; often Net 30", "Many pay in set batches and need a purchase order (PO) number on the invoice."],
          ["Long or expensive project", "Deposit upfront, then milestones", "You are never far ahead of what the client has paid."],
          ["Repeat client who pays late", "Shorten the terms or ask for a deposit", "Late history is the best predictor of future late payments."],
        ],
      },
      { type: "h2", text: "Is \"due on receipt\" better than a specific due date?" },
      {
        type: "p",
        text: "\"Due on receipt\" sounds urgent, but many clients read it as \"whenever\". A specific due date, such as \"Due November 14\", is harder to ignore and gives you a clear day to follow up. If you want speed, combine both: \"Due on receipt, by November 14.\"",
      },
      { type: "h2", text: "Should you offer an early-payment discount?" },
      {
        type: "p",
        text: "Terms like \"2/10 Net 30\" offer 2% off if the client pays within 10 days. On a $1,500 invoice dated November 3, that means the client can pay $1,470 by November 13 or the full $1,500 by December 3. The discount costs you $30, but it can pull cash in 20 days earlier.",
      },
      {
        type: "p",
        text: "That is a real price. A 2% discount for paying 20 days sooner works out to a high annualized cost, so it only makes sense if you genuinely need the cash or the client is a slow payer who would otherwise take 45 days. For small jobs with individuals, a short due date is usually simpler than a discount.",
      },
      { type: "h2", text: "How do you write payment terms on an invoice?" },
      {
        type: "ol",
        items: [
          "Put the due date near the total, where the client's eye lands.",
          "State the term in words and as a date: \"Net 15, due November 18.\"",
          "List the payment methods you accept and the details needed to pay.",
          "Show any deposit already paid so the balance due is unambiguous.",
          "If you charge a late fee, state it, and make sure it was agreed before the work started.",
        ],
      },
      {
        type: "template",
        label: "Standard terms (small business client)",
        text: "Payment due within 15 days (by November 18). Pay by bank transfer to [account details] or by card at [link]. A late fee of 1.5% per month applies to balances more than 30 days overdue.",
      },
      {
        type: "template",
        label: "Terms with a deposit",
        text: "A 50% deposit of $[amount] was received on [date]. The remaining balance of $[amount] is due on completion, no later than [date].",
      },
      {
        type: "template",
        label: "Early-payment discount",
        text: "Pay within 10 days (by November 13) and take 2% off. Otherwise the full amount is due within 30 days (by December 3).",
      },
      { type: "h2", text: "When should you agree on payment terms?" },
      {
        type: "p",
        text: "Before you start the work, not when you send the invoice. Put the terms on your estimate so the client has already accepted them, and repeat them on the invoice. A client who agreed to Net 7 in writing is much easier to follow up with than one who first sees a deadline on the bill.",
      },
      {
        type: "tip",
        text: "If you plan to charge a late fee, the terms need to say so before the job starts. A fee that appears for the first time on an overdue invoice invites a dispute.",
      },
      { type: "h2", text: "What payment terms mistakes cost you the most?" },
      {
        type: "ul",
        items: [
          "Leaving terms off entirely, so the client decides when \"soon\" is.",
          "Using \"Net 30\" by default when your clients would happily pay in a week.",
          "Starting the clock late: if you invoice two weeks after the job, Net 30 is really 44 days from the work.",
          "Writing terms but no payment details, so the client has to email you to ask how to pay.",
          "Changing terms after the fact. Agree once, in writing, and keep them consistent per client.",
        ],
      },
      { type: "h2", text: "What should you do when an invoice passes its due date?" },
      {
        type: "p",
        text: "Send a friendly reminder the day after the due date, with the invoice attached again. Our guide on following up on an unpaid invoice has message templates for each stage, and the late fees guide covers when and how to charge them.",
      },
      { type: "h2", text: "How Invoiceflint handles payment terms" },
      {
        type: "p",
        text: "In Invoiceflint you set a due date on each invoice, and every invoice moves through Draft, Sent, Viewed, and Paid, with overdue invoices standing out so you know who to follow up with. You get a notification when a client opens an invoice, which tells you whether the deadline has been seen. Pro adds automatic email reminders you can schedule before, on, and after the due date. Invoiceflint is free to download; sending requires Pro, which starts with a free trial.",
      },
    ],
  },
  {
    slug: "how-to-follow-up-on-unpaid-invoice",
    title: "How to Follow Up on an Unpaid Invoice (With Templates)",
    description:
      "A simple follow-up schedule for unpaid invoices, plus copy-and-paste reminder messages for email, text, and WhatsApp that stay polite and get results.",
    datePublished: "2026-10-31",
    dateModified: "2026-12-18",
    related: ["invoice-payment-terms", "how-to-charge-late-fees", "get-paid-faster-as-a-freelancer", "invoice-vs-statement"],
    trades: ["freelancers", "contractors", "consultants"],
    body: [
      {
        type: "p",
        text: "To follow up on an unpaid invoice, send a friendly reminder a few days before it's due, another on the due date, and a firmer one at 7 and 14 days overdue, always including the invoice number, the amount, and a link to the invoice. Pick up the phone after the second reminder, and send a formal final notice if it passes 30 days.",
      },
      {
        type: "p",
        text: "Most late invoices aren't refusals. They're forgotten, buried in an inbox, or waiting on someone else's approval, so a short, well-timed reminder fixes most of them. Below are the schedule, copy-and-paste messages for email and text, a phone script, and what to say when a client gives you a specific excuse.",
      },
      { type: "h2", text: "First, check whether the invoice was opened" },
      {
        type: "p",
        text: "Before you chase, find out what actually happened. If the client never opened the invoice, it may have gone to spam or to the wrong person — resend it to the right contact. If they opened it but haven't paid, a reminder is appropriate. Invoiceflint notifies you the moment a client views an invoice, so you know which situation you're in.",
      },
      { type: "h2", text: "A follow-up schedule that works" },
      {
        type: "table",
        head: ["When", "What to send", "Tone"],
        rows: [
          ["3 days before the due date", "A courtesy heads-up with the amount and due date", "Friendly"],
          ["On the due date", "A short note that payment is due today", "Friendly"],
          ["7 days overdue", "A reminder with the invoice link", "Polite and direct"],
          ["14 days overdue", "A firmer reminder that mentions late fees, if your terms include them", "Firm"],
          ["30+ days overdue", "A final notice with a deadline and next steps", "Formal"],
        ],
      },
      { type: "h2", text: "Reminder templates" },
      { type: "h3", text: "Before the due date" },
      {
        type: "template",
        label: "Email or message",
        text: "Hi [Name], just a quick heads-up that invoice [INV-0001] for [amount] is due on [date]. You can view and download it here: [link]. Thanks again for the work — let me know if you have any questions.",
      },
      { type: "h3", text: "On the due date" },
      {
        type: "template",
        label: "Email or message",
        text: "Hi [Name], a friendly reminder that invoice [INV-0001] for [amount] is due today. Here's the link again in case it's handy: [link]. Thank you!",
      },
      { type: "h3", text: "7 days overdue" },
      {
        type: "template",
        label: "Email or message",
        text: "Hi [Name], I'm following up on invoice [INV-0001] for [amount], which was due on [date]. Could you let me know when I can expect payment? If it's already on its way, please ignore this — and thank you.",
      },
      { type: "h3", text: "14 days overdue" },
      {
        type: "template",
        label: "Email",
        text: "Hi [Name], invoice [INV-0001] for [amount] is now two weeks overdue. Please arrange payment by [date]. As set out in the invoice terms, a late fee of [fee] applies to balances more than [X] days overdue. If something is holding this up, reply and let's sort it out.",
      },
      { type: "h3", text: "Final notice" },
      {
        type: "template",
        label: "Email",
        text: "Hi [Name], this is a final notice for invoice [INV-0001] for [amount], now [X] days overdue. If payment isn't received by [date], I'll need to [pause further work / refer this to a collections service]. I'd much rather resolve it directly — please get in touch today.",
      },
      { type: "h2", text: "What should you say when the client gives an excuse?" },
      {
        type: "p",
        text: "Once you follow up, you'll often get a reply instead of a payment. Most replies fall into a handful of patterns, and each has a best next move. The goal is always the same: turn a vague promise into a specific date.",
      },
      {
        type: "table",
        head: ["What the client says", "What it usually means", "Your best reply"],
        rows: [
          ["\"I never got it.\"", "It went to spam, or to the wrong person", "Resend the link right away and ask them to confirm they have it"],
          ["\"I'll pay it this week.\"", "Good intent, no date", "Thank them and ask for a specific day: \"Great, can I expect it by Friday?\""],
          ["\"It's with accounts payable.\"", "A company approval process", "Ask for the contact, the invoice or PO number they need, and the payment run date"],
          ["\"We're waiting on our client to pay us.\"", "A cash-flow problem", "Offer a short payment plan in writing, such as two equal payments"],
          ["\"I think the amount is wrong.\"", "A real dispute, or a stall", "Ask which line item they question, fix any real error, and reissue the invoice"],
          ["No reply at all", "Ignoring it, or not seeing messages", "Switch channel: if you emailed, text or call; ask for a reply within two business days"],
        ],
      },
      { type: "h2", text: "What can you say on a phone call?" },
      {
        type: "p",
        text: "A call feels awkward, but it is often the fastest fix. Keep it brief and factual, and end with a date you can write down.",
      },
      {
        type: "template",
        label: "Phone call script",
        text: "Hi [Name], it's [your name] from [business]. I'm calling about invoice [INV-0001] for [amount], which was due on [date]. I wanted to check that you received it and see if there's anything holding it up. [Listen.] Thanks. So I can note it down: when can I expect the payment? [Confirm the date.] Great, I'll send you a quick message with the link and the date we agreed.",
      },
      { type: "h2", text: "What does a short text or WhatsApp reminder look like?" },
      {
        type: "p",
        text: "Text messages work best when they're short and carry the link, so the client can act in one tap. Skip the long explanation and put the key facts in the first line.",
      },
      {
        type: "template",
        label: "Text or WhatsApp message",
        text: "Hi [Name], quick reminder: invoice [INV-0001] for [amount] was due on [date]. Here's the link to view or download it: [link]. Could you let me know when it will be paid? Thank you!",
      },
      { type: "h2", text: "What does a follow-up timeline look like in practice?" },
      {
        type: "p",
        text: "Say you finish a bathroom repair on March 1 and send a $640 invoice with net 14 terms, so it's due March 15. Here's how the follow-up could run.",
      },
      {
        type: "table",
        head: ["Date", "Action", "Result"],
        rows: [
          ["Mar 1", "Send invoice INV-0042 for $640 by link", "Client opens it that evening"],
          ["Mar 12", "Courtesy reminder by text", "Client replies \"thanks, will do\""],
          ["Mar 15", "Due-date reminder with the link", "No reply"],
          ["Mar 22", "7-day reminder, then a short call", "Client says the invoice is with their partner; agrees to pay by Mar 25"],
          ["Mar 25", "Confirmation text with the link", "Paid; you mark the invoice paid"],
        ],
      },
      {
        type: "p",
        text: "Nothing here was aggressive. Each message was short, specific, and sent on a schedule, and the call at day seven turned \"soon\" into a date. That's the pattern to repeat.",
      },
      { type: "h2", text: "Tips for following up" },
      {
        type: "ul",
        items: [
          "Always include the invoice number, the amount, and a link to the invoice.",
          "Keep it short. A reminder is not the place to re-explain the project.",
          "Use the channel the client actually reads. WhatsApp or a text often gets a faster reply than email.",
          "Pick up the phone after the second reminder — a call resolves most stuck payments.",
          "Pause new work for a client with a significantly overdue balance.",
        ],
      },
      { type: "h2", text: "When should you stop being polite and escalate?" },
      {
        type: "p",
        text: "If an invoice is more than 30 days overdue and the client has ignored reminders, a call, and a final notice, it's time to move from reminders to a formal process. Pause any further work for that client, send a written final notice with a deadline, and keep a record of every message you sent and when.",
      },
      {
        type: "ul",
        items: [
          "Keep copies of the signed estimate, the invoice, and your messages. They are your evidence if you need to take further steps.",
          "A collections service or small claims court may be options, but the rules and limits differ by state and country, so check your local court's official website or ask a local professional before you act.",
          "Weigh the cost. For a small balance, an agreed payment plan can be worth more than a long dispute.",
        ],
      },
      { type: "h2", text: "How can you avoid chasing invoices in the first place?" },
      {
        type: "ul",
        items: [
          "Put payment terms and your late-fee policy on the estimate, so the client agrees before the work starts.",
          "Ask for a deposit on larger jobs, which filters out clients who are slow to pay.",
          "Send the invoice the same day you finish the job, while the work is fresh.",
          "Make it easy to pay: include clear payment instructions on the invoice itself.",
        ],
      },
      { type: "h2", text: "Automate the routine reminders" },
      {
        type: "p",
        text: "Writing every reminder by hand is tedious, and easy to forget on a busy week. Invoiceflint Pro sends automatic email reminders before, on, and after the due date, so the polite nudges go out on schedule and you only step in personally when an invoice is seriously late.",
      },
    ],
  },
  {
    slug: "how-to-write-an-estimate",
    title: "How to Write an Estimate for a Job (That Clients Approve)",
    description:
      "What to include in a job estimate, how to price the work, and how to send it so clients say yes. Includes a worked example estimate you can copy.",
    datePublished: "2026-10-31",
    dateModified: "2026-12-17",
    related: ["joist-vs-invoice-simple", "estimate-vs-invoice", "how-to-ask-for-a-deposit", "how-much-to-charge-for-house-cleaning"],
    trades: ["painters", "contractors", "roofers", "movers"],
    body: [
      {
        type: "p",
        text: "A good estimate does two jobs: it tells the client what the work will cost, and it convinces them you're the right person to do it. Clear, itemized, quickly delivered estimates win more work than vague ones — even when the price is higher.",
      },
      { type: "h2", text: "Estimate vs. quote" },
      {
        type: "p",
        text: "The terms are often used interchangeably. Strictly, an estimate is an informed approximation that can change if the job turns out differently, while a quote is a fixed price. Whichever word you use, say on the document whether the price is fixed or may change, and under what conditions.",
      },
      { type: "h2", text: "What to include in an estimate" },
      {
        type: "ul",
        items: [
          "Your business name, contact details, and logo.",
          "The client's name and the job address.",
          "An estimate number and date, so you can refer to it later.",
          "A clear scope of work: what you will do, and what you won't (exclusions).",
          "Itemized line items for labor and materials, with quantities and prices.",
          "Tax and the total.",
          "An expiry date — prices for materials change.",
          "Deposit requirements and payment terms.",
          "How to accept: a signature, a reply, or a one-tap online approval.",
        ],
      },
      { type: "h2", text: "Example estimate" },
      {
        type: "table",
        head: ["Item", "Qty", "Rate", "Amount"],
        rows: [
          ["Interior painting – living room walls, 2 coats", "1", "$850.00", "$850.00"],
          ["Ceiling – living room", "1", "$240.00", "$240.00"],
          ["Paint and primer (gallons)", "5", "$52.00", "$260.00"],
          ["Surface prep and minor drywall repair (hours)", "2", "$60.00", "$120.00"],
          ["Total", "", "", "$1,470.00"],
        ],
      },
      {
        type: "p",
        text: "Notes: Valid for 30 days. A 30% deposit secures the start date. Price assumes walls are in sound condition; significant repairs will be quoted separately.",
      },
      { type: "h2", text: "How to price the job" },
      {
        type: "ul",
        items: [
          "Labor: estimate the hours and multiply by your rate, or use a flat price for jobs you do often.",
          "Materials: list what you'll buy, with your markup included.",
          "Contingency: for jobs with unknowns, say so and explain how surprises will be priced.",
          "Minimum charge: small jobs should still cover your travel and setup time.",
        ],
      },
      { type: "h2", text: "How to get more estimates approved" },
      {
        type: "ol",
        items: [
          "Send it fast — ideally the same day you see the job. The first professional estimate often wins.",
          "Itemize it. A breakdown builds trust; a single lump sum invites haggling.",
          "Offer options where it makes sense, such as standard and premium materials.",
          "Set an expiry date to create a natural decision point.",
          "Make it easy to say yes. Let the client approve online instead of printing, signing, and scanning.",
          "Follow up once if you haven't heard back within a few days.",
        ],
      },
      { type: "h2", text: "How do you work out the price, step by step?" },
      {
        type: "p",
        text: "Here is the same painting job priced from scratch. Pricing from the numbers up, instead of guessing a total, makes it easy to explain every line if the client asks.",
      },
      {
        type: "table",
        head: ["Step", "Calculation", "Result"],
        rows: [
          ["1. Estimate labor hours", "2 painters x 9 hours", "18 hours"],
          ["2. Price the labor", "18 hours x $45.00 per hour", "$810.00"],
          ["3. Price the materials", "Paint, primer, tape, and drop cloths, $210.00 plus a 15% markup", "$241.50"],
          ["4. Add a contingency", "5% of labor and materials for unknowns", "$52.58"],
          ["5. Add your minimum for travel and setup", "Flat fee", "$40.00"],
          ["Estimate total (before tax)", "Sum of steps 2 to 5", "$1,144.08"],
        ],
      },
      {
        type: "p",
        text: "These rates are made-up round numbers for illustration, not market prices. Use your own hourly rate, your real material costs, and the markup you actually need to cover pickup time and waste.",
      },
      { type: "h2", text: "Should you give a fixed price or a range?" },
      {
        type: "table",
        head: ["Situation", "Best format", "Why"],
        rows: [
          ["Simple, well-defined job you've done many times", "Fixed price", "Clients like certainty, and you know your costs."],
          ["Job with hidden conditions (old plumbing, rot, unknown wiring)", "Range, or fixed price plus a stated exclusion", "Protects you if the wall opens up to a surprise."],
          ["Work billed by time (repairs, maintenance, ongoing help)", "Hourly rate with an estimated number of hours", "The final bill follows the real time spent."],
          ["Large job in several phases", "Fixed price per phase", "Each phase is approved and invoiced on its own."],
        ],
      },
      { type: "h2", text: "What should the scope of work say?" },
      {
        type: "p",
        text: "The scope is the part that prevents arguments later. Write it so a stranger could tell what is and isn't included. Describe the areas, the number of coats or visits, and the finish or material grade. Then add a short exclusions line, such as \"Furniture moving, wallpaper removal, and repairs beyond minor patching are not included.\"",
      },
      { type: "h2", text: "What are the most common estimating mistakes?" },
      {
        type: "ul",
        items: [
          "Quoting a single lump sum with no breakdown, which invites the client to negotiate the whole number.",
          "Forgetting your own time: driving to the site, buying materials, and cleanup all take hours.",
          "Leaving out an expiry date, so a price from months ago is still on the table after material costs change.",
          "Not saying what happens if the scope grows. A change in scope should mean a written change to the price.",
          "Skipping the deposit and payment terms, then having to bring up money after the work is done.",
          "Sending it days late. Clients often hire the first person who gives them a clear number.",
        ],
      },
      { type: "h2", text: "What should you say when you send an estimate?" },
      {
        type: "template",
        label: "Message to send with an estimate",
        text: "Hi [Client name], thanks for showing me the [job] today. Here's my estimate for [short scope]: [link or attached PDF]. The total is $[amount], valid until [date]. It includes [key inclusions] and doesn't include [key exclusions]. If it looks good, you can approve it right from the link and I'll reserve [start date]. Any questions, just reply here. - [Your name]",
      },
      {
        type: "template",
        label: "One follow-up, a few days later",
        text: "Hi [Client name], just checking you got my estimate for [job]. Happy to adjust the scope or materials if that helps with the budget. The price holds until [date]. - [Your name]",
      },
      { type: "h2", text: "What happens after the client approves?" },
      {
        type: "ol",
        items: [
          "Get the approval in writing: a signature, a reply, or an online accept button. Keep it with the estimate.",
          "Collect the deposit if you asked for one, and confirm the start date.",
          "Do the work. If the scope changes, write it down and get the new price approved before you continue.",
          "Turn the approved estimate into an invoice, keeping the same line items, plus any approved changes.",
          "Send the invoice with clear payment terms, and follow up on the due date if it hasn't been paid.",
        ],
      },
      {
        type: "tip",
        text: "Copy the estimate's line items into the invoice exactly. When the two documents match, the client has nothing to question, and you get paid faster.",
      },
      { type: "h2", text: "How does Invoiceflint handle estimates?" },
      {
        type: "p",
        text: "In Invoiceflint, you build the estimate from a mobile form with line items, quantities, rates, discounts, and tax, then send it by link, email, WhatsApp, or PDF. Clients open your estimate from a link and accept or decline it in their browser, with no app or account needed. You're notified when they view it and when they respond, and an accepted estimate converts to an invoice with one tap, with the line items and totals carried over. Invoiceflint is free to download, and you can create and preview estimates for free.",
      },
    ],
  },
  {
    slug: "how-to-ask-for-a-deposit",
    title: "How to Ask for a Deposit (and Invoice It Properly)",
    description:
      "When to ask clients for a deposit, how much to charge, what to say, and exactly how to show the deposit as a credit on the final invoice.",
    datePublished: "2026-10-31",
    dateModified: "2026-12-11",
    related: ["how-to-write-an-estimate", "invoice-payment-terms", "how-much-to-charge-for-house-cleaning", "how-much-to-charge-for-pressure-washing"],
    trades: ["contractors", "roofers", "caterers", "web-developers"],
    body: [
      {
        type: "p",
        text: "To ask for a deposit, tell the client before any work starts, in writing, how much you need and why: \"I take a 30% deposit to order materials and hold your start date.\" Then send a separate deposit invoice and don't schedule the job until it's paid."
      },
      {
        type: "p",
        text: "A deposit protects you from no-shows and unpaid materials, and it filters out clients who aren't serious. This guide covers when to ask, how much to ask for, what to say, how to invoice the deposit and credit it on the final bill, and what to do if a client pushes back."
      },
      {
        type: "h2",
        text: "When should you ask for a deposit?"
      },
      {
        type: "ul",
        items: [
          "You need to buy materials or equipment before the job starts.",
          "You're reserving a date that you'd otherwise sell to someone else, like a wedding or event.",
          "The work is custom and hard to resell if the client walks away.",
          "The project is large or long.",
          "It's a new client with no payment history."
        ]
      },
      {
        type: "p",
        text: "If none of those apply, such as a one-hour repair for a regular customer, you can usually skip it and invoice when the job is done."
      },
      {
        type: "h2",
        text: "How much should a deposit be?"
      },
      {
        type: "p",
        text: "Deposits commonly range from 10% to 50% of the job. Materials-heavy work should at least cover the materials; creative projects often ask for 30–50% upfront; date-based bookings often use a fixed retainer. Some places limit how much a home-improvement contractor can collect upfront — California, for example — so check the rules where you work."
      },
      {
        type: "table",
        head: [
          "Type of work",
          "Typical deposit",
          "What it covers"
        ],
        rows: [
          [
            "Remodel or large repair",
            "10–33%, or the cost of materials",
            "Materials and scheduling"
          ],
          [
            "Custom or made-to-order work",
            "30–50%",
            "Materials and your time already committed"
          ],
          [
            "Creative project (design, photography, web)",
            "30–50%",
            "Kickoff and reserved time"
          ],
          [
            "Event or catering",
            "Fixed retainer or 25–50%",
            "Holding the date"
          ],
          [
            "Recurring service (cleaning, lawn care)",
            "Usually none",
            "Invoice after each visit"
          ]
        ]
      },
      {
        type: "p",
        text: "These are common ranges, not rules. Pick the number that covers your real up-front costs, then round to something simple the client can say yes to."
      },
      {
        type: "h2",
        text: "What should you say when you ask for a deposit?"
      },
      {
        type: "p",
        text: "Keep it short, give one reason, and make the next step obvious. Clients rarely object to a deposit when it's presented as how you work rather than as a request for a favor."
      },
      {
        type: "template",
        label: "Message after the estimate is approved",
        text: "Thanks for approving the estimate! To lock in your start date of [date] and order materials, I ask for a [30%] deposit of [amount]. Here's the deposit invoice: [link]. Once it's paid, you're on the schedule."
      },
      {
        type: "template",
        label: "Line to put on the estimate itself",
        text: "Deposit: [30%] ([amount]) is due before work begins and is credited to your final invoice. Remaining balance is due [on completion / within 7 days of completion]."
      },
      {
        type: "h2",
        text: "How do you invoice a deposit?"
      },
      {
        type: "ol",
        items: [
          "Send a separate deposit invoice that references the estimate number.",
          "Record the payment when it arrives, and note the date and method.",
          "When the job is done, invoice the full amount and subtract the deposit as its own line, referencing the deposit invoice.",
          "Show the remaining balance due clearly."
        ]
      },
      {
        type: "p",
        text: "Never just quietly lower the final total. If the deposit isn't shown as a line, the client may not remember paying it, and your books won't match your bank."
      },
      {
        type: "table",
        head: [
          "Final invoice line",
          "Amount"
        ],
        rows: [
          [
            "Kitchen cabinet installation – labor and materials",
            "$6,000.00"
          ],
          [
            "Less deposit received (INV-0042)",
            "–$1,800.00"
          ],
          [
            "Balance due",
            "$4,200.00"
          ]
        ]
      },
      {
        type: "h2",
        text: "Example: deposit, then final invoice, step by step"
      },
      {
        type: "p",
        text: "Say a client approves a $6,000 cabinet installation estimate and you ask for 30% up front. Here's the full paper trail:"
      },
      {
        type: "table",
        head: [
          "Step",
          "Document",
          "Amount",
          "Status"
        ],
        rows: [
          [
            "1. Estimate approved",
            "EST-0017",
            "$6,000.00",
            "Accepted"
          ],
          [
            "2. Deposit invoice (30%)",
            "INV-0042",
            "$1,800.00",
            "Paid on Dec 1"
          ],
          [
            "3. Work finished Dec 14, final invoice",
            "INV-0043",
            "$6,000.00 less $1,800.00 deposit",
            "$4,200.00 due Dec 21"
          ]
        ]
      },
      {
        type: "p",
        text: "Each document points to the one before it, so anyone reading the file, whether that's the client, a bookkeeper or you next spring, can follow the money."
      },
      {
        type: "h2",
        text: "Should a deposit be refundable?"
      },
      {
        type: "p",
        text: "Decide in advance and write it on the estimate. A booking retainer for a date is often non-refundable, while a materials deposit is usually credited to the final bill. Either way, clients accept the policy more readily when they've seen it before paying. If you've already bought materials for a client who then cancels, a clear policy lets you keep what you spent and refund the rest."
      },
      {
        type: "p",
        text: "Rules about refunds and deposit limits differ by state and by type of work, so check your local requirements before you write a policy."
      },
      {
        type: "h2",
        text: "What if a client pushes back on a deposit?"
      },
      {
        type: "ul",
        items: [
          "Explain the reason: \"The deposit pays for your materials, so I'm not out of pocket if plans change.\"",
          "Offer a smaller amount, such as the cost of materials only, instead of dropping the deposit altogether.",
          "Split it: part now, part when materials arrive, the rest on completion.",
          "Offer a progress schedule for big jobs, with each payment tied to a stage of the work.",
          "If a client refuses any up-front payment on a custom job, it is reasonable to decline the work."
        ]
      },
      {
        type: "h2",
        text: "Mistakes to avoid"
      },
      {
        type: "ul",
        items: [
          "Asking verbally and never putting it on an invoice, so there's no record.",
          "Starting work before the deposit has actually arrived.",
          "Forgetting to credit the deposit on the final invoice, which causes disputes.",
          "Using a vague due date. Say exactly when the deposit is due, for example within 3 days of approval.",
          "Mixing the deposit into the final invoice instead of sending it separately."
        ]
      },
      {
        type: "tip",
        text: "Put your deposit policy on every estimate by default. Then it's a standing rule rather than a special request, and no client feels singled out."
      },
      {
        type: "h2",
        text: "How Invoiceflint handles deposits"
      },
      {
        type: "p",
        text: "In Invoiceflint you can send an estimate, and the client can accept it online in their browser without installing anything. Create the deposit as its own invoice, send it by link, email, WhatsApp or PDF, and you get a notification when the client opens it. When the money arrives you record the payment, then credit the deposit on the final invoice, for example with a discount line, so the balance due is clear. Invoiceflint doesn't process payments, so your client pays you directly, however you prefer. It's free to download; sending requires Pro, which starts with a free trial."
      }
    ],
  },
  {
    slug: "how-to-charge-late-fees",
    title: "How to Charge Late Fees on Invoices",
    description:
      "How to charge late fees on invoices: how much to charge, copy-ready wording, a worked example, and how to enforce it without losing the client.",
    datePublished: "2026-10-31",
    dateModified: "2026-12-12",
    related: ["invoice-payment-terms", "how-to-follow-up-on-unpaid-invoice", "get-paid-faster-as-a-freelancer", "how-to-send-an-invoice-on-paypal"],
    trades: ["consultants", "contractors", "cleaners"],
    body: [
      {
        type: "p",
        text: "You can charge a late fee on an invoice if the client agreed to it in writing before the work started, and if the amount stays within what your state or country allows. Use the [late fee calculator](/tools/late-fee-calculator) to work out the amount. The most common setup for US small businesses is a flat fee or a monthly percentage such as 1.5% (about 18% a year), stated on your estimate and repeated on every invoice.",
      },
      {
        type: "p",
        text: "A late fee gives clients a reason to pay on time and compensates you when they don't. Used well, it's rarely charged. Its main job is to move your invoice up the client's priority list.",
      },
      { type: "h2", text: "Can I charge a late fee if it wasn't in my contract?" },
      {
        type: "p",
        text: "It's risky. A late fee that appears for the first time on an overdue invoice feels like a penalty sprung on the client, and it may not be enforceable. Put your late fee policy in your estimate, contract, or terms before the work begins, then repeat it on every invoice so nobody can say they weren't told.",
      },
      {
        type: "p",
        text: "If you already have an ongoing client and no written policy, add it going forward: send a short message announcing the new terms, get a reply that says \"OK,\" and apply it only to new jobs.",
      },
      { type: "h2", text: "What are the common late fee structures?" },
      {
        type: "table",
        head: ["Type", "Example", "Notes"],
        rows: [
          ["Flat fee", "$25 if payment is more than 15 days late", "Simple and easy to explain; best for small invoices"],
          ["Monthly percentage", "1.5% per month on the overdue balance", "Common with business clients; adds up the longer the invoice sits"],
          ["One-time percentage", "5% of the invoice total once overdue", "Scales with the size of the job"],
          ["Flat fee plus percentage", "$25 once, then 1.5% per month after 30 days", "Discourages short delays and long ones"],
        ],
      },
      { type: "h2", text: "How much should a late fee be?" },
      {
        type: "p",
        text: "A rate of 1.5% per month is widely used by US businesses. It works out to 18% a year, but it is a convention rather than a legal default or limit. Higher rates are more likely to be challenged, and some states treat charges above their interest caps as unlawful. Keep it modest: the goal is on-time payment, not profit.",
      },
      {
        type: "p",
        text: "Here is what each structure costs the client on a $1,200 invoice that is paid late:",
      },
      {
        type: "table",
        head: ["Structure", "Paid 20 days late", "Paid 60 days late"],
        rows: [
          ["$25 flat fee (after 15 days)", "$25.00", "$25.00"],
          ["1.5% per month (charged monthly)", "$18.00 (first month)", "$36.00 (two months)"],
          ["5% one-time", "$60.00", "$60.00"],
        ],
      },
      { type: "h2", text: "What are the legal limits on late fees?" },
      {
        type: "p",
        text: "Rules on late fees and interest vary by country and state, and they often differ for consumers and businesses. In the US, limits are set state by state, and some states cap the interest or fees you can charge. In the UK and the EU, businesses have a statutory right to claim interest on late payments from other businesses. Because the numbers change and the rules differ for consumers, check your own state's or country's official guidance, or ask a local accountant or lawyer, before you set your rate.",
      },
      {
        type: "p",
        text: "Two habits keep you on safe ground everywhere. First, agree on the fee in writing before the work. Second, add \"or the maximum permitted by law, whichever is lower\" to your wording so a too-high rate doesn't invalidate the whole clause. Avoid charging a fee on top of an earlier fee (compounding) unless your agreement says so clearly.",
      },
      { type: "h2", text: "What wording should I use for a late fee?" },
      {
        type: "template",
        label: "On your estimate and invoices",
        text: "Payment is due within 14 days of the invoice date. Balances unpaid after 30 days incur a late fee of 1.5% per month, or the maximum permitted by law if lower.",
      },
      {
        type: "template",
        label: "Flat fee version",
        text: "Payment is due within 14 days of the invoice date. A late fee of $25 applies to any invoice unpaid 15 days after the due date.",
      },
      { type: "h2", text: "How do I add a late fee to an invoice?" },
      {
        type: "ol",
        items: [
          "Check that the fee is in your signed estimate, contract, or written terms.",
          "Confirm the invoice is actually overdue under those terms (count from the due date, not the invoice date).",
          "Send a friendly reminder first and note the date the fee will start.",
          "If the invoice is still unpaid, add the fee as its own line item, such as \"Late fee: 1.5% on $1,200.00, 30 days\", so it's clear and traceable.",
          "Send the updated invoice with the new total and a fresh due date.",
        ],
      },
      { type: "h2", text: "Worked example: invoice with a late fee" },
      {
        type: "p",
        text: "A cleaner invoices a client $1,200 for a deep clean and move-out service, due in 14 days. The agreed terms: 1.5% per month after 30 days. The client pays on day 52 without a reminder.",
      },
      {
        type: "table",
        head: ["Line item", "Amount"],
        rows: [
          ["Move-out deep clean (original invoice, #1043)", "$1,200.00"],
          ["Late fee: 1.5% of $1,200.00, one month overdue", "$18.00"],
          ["Total due", "$1,218.00"],
        ],
      },
      { type: "h2", text: "A message to send before charging the fee" },
      {
        type: "template",
        label: "Overdue reminder, polite but clear",
        text: "Hi Sam, just a note that invoice #1043 for $1,200.00 was due on Nov 14 and is still open. Per the terms on our estimate, a late fee of 1.5% per month applies after 30 days, which would start on Dec 14. If you've already sent payment, thank you and please ignore this. Otherwise you can pay at the link on the invoice. Thanks!",
      },
      { type: "h2", text: "Should you actually charge it?" },
      {
        type: "p",
        text: "Use judgment. Waiving the fee once for a good client who apologizes builds goodwill; enforcing it consistently for clients who are always late protects your cash flow. What matters most is that the policy is clear, so the conversation is about the agreed terms rather than your feelings.",
      },
      {
        type: "tip",
        text: "If you waive a fee, say so in writing (\"I've waived the late fee this time\"). It reminds the client that the policy is real without souring the relationship.",
      },
      { type: "h2", text: "What else helps invoices get paid on time?" },
      {
        type: "ul",
        items: [
          "Shorter terms: net 7 or net 14 instead of net 30 where clients allow it.",
          "A deposit up front for larger jobs, so the final invoice is smaller.",
          "Invoices sent the same day the work finishes, while the job is fresh.",
          "Easy payment: a link or clear instructions for the method the client prefers.",
          "Reminders before the due date, not only after it.",
        ],
      },
      { type: "h2", text: "How does Invoiceflint help with late payments?" },
      {
        type: "p",
        text: "Invoiceflint flags overdue invoices automatically, and you get a notification the moment a client opens an invoice, so you know whether it was seen. Invoiceflint Pro can send automatic email reminders before, on, and after the due date, so most invoices get paid before a late fee ever comes up.",
      },
    ],
  },
  {
    slug: "invoice-vs-receipt",
    title: "Invoice vs. Receipt: What's the Difference?",
    description:
      "An invoice asks for payment; a receipt confirms it. See what each one includes, when to send it, and whether your business needs both documents.",
    datePublished: "2026-10-31",
    dateModified: "2026-12-19",
    related: ["estimate-vs-invoice", "invoice-vs-bill", "invoice-vs-statement", "invoice-vs-purchase-order"],
    trades: ["cleaners", "handymen", "pet-groomers", "auto-mechanics"],
    body: [
      {
        type: "p",
        text: "An invoice asks a client to pay; a receipt confirms that they did. An invoice is sent before payment and shows the amount owed and the due date, while a receipt is sent after payment and shows the amount received, the date, and the payment method.",
      },
      {
        type: "p",
        text: "The two documents look alike and both record a sale, so they are easy to mix up. This guide shows the differences side by side, walks through one job from invoice to receipt with real numbers, and covers the common cases: cash, partial payments, and clients who ask for a receipt.",
      },
      { type: "h2", text: "What is the difference between an invoice and a receipt?" },
      {
        type: "table",
        head: ["", "Invoice", "Receipt"],
        rows: [
          ["Purpose", "Requests payment", "Confirms payment"],
          ["When it's sent", "Before the client pays", "After the client pays"],
          ["Key details", "Amount owed, due date, payment terms", "Amount paid, payment date, payment method"],
          ["What it shows", "Money owed to you", "Money received by you"],
          ["Who needs it", "You, to get paid", "The client, as proof of payment"],
          ["Can it be partial?", "Yes, with a balance due", "Yes, one receipt per payment"],
        ],
      },
      { type: "h2", text: "What does an invoice include?" },
      {
        type: "ul",
        items: [
          "A unique invoice number and the invoice date.",
          "Your details and the client's details.",
          "Itemized products or services, with quantities and prices.",
          "Tax, the total due, the due date, and how to pay.",
        ],
      },
      { type: "h2", text: "What does a receipt include?" },
      {
        type: "ul",
        items: [
          "A receipt number, or a reference to the invoice it settles.",
          "The amount paid and the date it was paid.",
          "The payment method, such as card, cash, or bank transfer.",
          "What the payment was for.",
          "Your business name and contact details.",
        ],
      },
      { type: "h2", text: "What does one job look like from invoice to receipt?" },
      {
        type: "p",
        text: "Say you fix a leaking kitchen faucet. You finish the job and send the invoice the same day, with payment due in 14 days. This is the invoice:",
      },
      {
        type: "table",
        head: ["Invoice INV-0042", "Qty", "Rate", "Amount"],
        rows: [
          ["Faucet repair labor", "1.5 hrs", "$80.00", "$120.00"],
          ["Replacement cartridge", "1", "$35.00", "$35.00"],
          ["Subtotal", "", "", "$155.00"],
          ["Sales tax (8% on parts only)", "", "", "$2.80"],
          ["Total due (net 14 days)", "", "", "$157.80"],
        ],
      },
      {
        type: "p",
        text: "(The tax line is an example. Whether labor is taxable depends on your state, so check the rules where you work.) Nine days later the client pays by card. Now you send the receipt, which restates what was paid and when, and points back to the invoice:",
      },
      {
        type: "template",
        label: "Receipt message",
        text: "Hi [Name], thanks for your payment. This is your receipt:\nReceipt for invoice INV-0042\nPaid: $157.80 on [date] by [card / cash / bank transfer]\nFor: faucet repair at [address]\nBalance due: $0.00\nThanks again, and let me know if anything else comes up. [Your business name]",
      },
      {
        type: "p",
        text: "The invoice number appears on both documents. That is what lets you, the client, and an accountant match the payment to the work later.",
      },
      { type: "h2", text: "Do you need both an invoice and a receipt?" },
      {
        type: "p",
        text: "For many small businesses, a paid invoice is enough of a record. But clients claiming the cost as a business expense, or paying in cash, often ask for a receipt. A simple approach: when payment arrives, mark the invoice as paid and send the client a copy that shows it has been settled.",
      },
      { type: "h2", text: "What if the client pays in cash or in parts?" },
      {
        type: "ul",
        items: [
          "Cash: give a receipt on the spot, because nothing else documents that you were paid. Keep a copy for your own books.",
          "Deposit: issue a receipt for the deposit, and show it as a credit on the final invoice so the client sees the remaining balance.",
          "Installments: one receipt per payment, each noting the amount paid and the balance still due.",
          "Overpayment or refund: note it on the receipt and in your records so the totals still add up.",
        ],
      },
      { type: "h2", text: "Which document should you send in each situation?" },
      {
        type: "table",
        head: ["Situation", "Send this", "Why"],
        rows: [
          ["You finished the job and want to be paid", "Invoice", "It states the amount owed and the due date."],
          ["The client paid by card, transfer, or app", "Receipt (or the invoice marked paid)", "It confirms the amount, date, and method."],
          ["The client paid cash on the spot", "Receipt, handed over right away", "Cash leaves no bank record on its own."],
          ["The client paid a deposit", "Receipt for the deposit, then an invoice for the balance", "Each document shows what was paid and what is still owed."],
          ["The client says they already paid", "Receipt for that payment", "It settles the question and ties the payment to the invoice."],
          ["The client wants a price before work starts", "Estimate, not an invoice", "Nothing is owed yet."],
        ],
      },
      { type: "h2", text: "What mistakes do people make with invoices and receipts?" },
      {
        type: "ul",
        items: [
          "Sending a receipt before the money has actually arrived. Wait until the payment clears, especially with checks and bank transfers.",
          "Leaving the invoice number off the receipt, which makes the payment hard to match to the job later.",
          "Calling an unpaid invoice a receipt. A document with a balance due is an invoice, whatever the heading says.",
          "Forgetting to mark partial payments, so the client is unsure how much is still owed.",
          "Not keeping copies. Save every invoice and receipt in one place so you can find them at tax time.",
        ],
      },
      { type: "h2", text: "Can a paid invoice work as a receipt?" },
      {
        type: "p",
        text: "In many cases, yes. If the invoice is clearly marked paid and shows the payment date, the amount, and the method, it does the same job as a receipt. If a client's accountant or employer asks for a document titled \"receipt,\" send one with the invoice number on it. Requirements differ by country and by who is asking, so when in doubt, ask the client what they need.",
      },
      { type: "h2", text: "Is a receipt the same as a proof of payment?" },
      {
        type: "p",
        text: "Often, yes. A receipt is the document most people mean by proof of payment, but a bank or card statement line, or a payment app confirmation, can also prove money moved. A receipt adds the detail those lack: what the payment was for and which invoice it settled.",
      },
      { type: "h2", text: "How do invoices, estimates, and receipts fit together?" },
      {
        type: "ul",
        items: [
          "Estimate: before the work, what it will probably cost.",
          "Invoice: after the work is agreed or done, what the client owes.",
          "Receipt: after payment, proof the client paid.",
        ],
      },
      {
        type: "tip",
        text: "Keep invoice and receipt numbers consistent. Reusing the invoice number on the receipt is the easiest way to avoid mismatches at tax time.",
      },
      { type: "h2", text: "How Invoiceflint handles invoices and payments" },
      {
        type: "p",
        text: "In Invoiceflint you can record payments as money arrives and see the balance due for every client, and each invoice moves through Draft, Sent, Viewed, and Paid so you can tell at a glance what has been settled. Clients open the invoice in a web browser and can download a PDF without installing an app, which gives them a copy to keep once it is paid.",
      },
    ],
  },
  {
    slug: "how-to-send-an-invoice-on-whatsapp",
    title: "How to Send an Invoice on WhatsApp",
    description:
      "Step by step: how to send a professional invoice to a client on WhatsApp, as a link or a PDF, plus a ready-to-send message you can copy and paste.",
    datePublished: "2026-10-31",
    dateModified: "2026-12-10",
    related: ["how-to-follow-up-on-unpaid-invoice", "how-to-invoice-a-client", "can-you-send-an-invoice-through-zelle-venmo-cash-app", "get-paid-faster-as-a-freelancer"],
    trades: ["tutors", "personal-trainers", "cleaners", "pet-groomers"],
    body: [
      {
        type: "p",
        text: "Yes, you can send an invoice on WhatsApp, and it is one of the fastest ways to reach a client. Send either a link to the invoice or a PDF attachment, put the amount and due date in the message itself, and follow up in the same chat if it goes unpaid.",
      },
      {
        type: "p",
        text: "For a lot of clients, WhatsApp is where messages actually get read. Sending your invoice there instead of an email that sits unopened can shorten the time it takes to get paid, especially with homeowners and small businesses. Below: link or PDF, the exact steps, what to write, and how to avoid the mistakes that make WhatsApp invoices look unprofessional.",
      },
      { type: "h2", text: "Should you send a link or a PDF on WhatsApp?" },
      {
        type: "p",
        text: "A link opens a web version of the invoice that the client can read on any phone and download as a PDF. With an app like Invoiceflint, it also tells you when the client has opened it. A PDF attachment is self-contained, but you can't tell whether it was read, and it can get lost in a long chat. For most clients a link is the better default; send the PDF too if a client asks for a file for their records.",
      },
      {
        type: "table",
        head: ["", "Link to the invoice", "PDF attachment"],
        rows: [
          ["Client can open it", "Any phone or computer browser", "Needs a PDF viewer (built into most phones)"],
          ["You know it was opened", "Yes, with an app that tracks views", "No"],
          ["Easy to find later in chat", "Link is easy to re-tap or forward", "Buried under newer messages and photos"],
          ["Works offline for the client", "No", "Yes, once downloaded"],
          ["Best for", "Most clients and repeat customers", "Clients who need a file for accounting or approval"],
        ],
      },
      { type: "h2", text: "How do you send an invoice on WhatsApp step by step?" },
      {
        type: "ol",
        items: [
          "Finish the invoice first: your business name, the client's name, an invoice number, itemized lines, the total, a due date, and how to pay.",
          "Turn it into a link or a PDF. In Invoiceflint, open the invoice and tap Send, then choose WhatsApp for a link or PDF for a file.",
          "Open the client's chat, or start a new chat with their number saved as a contact.",
          "Paste the link or attach the PDF, and add a short message with the amount and due date (template below).",
          "Check that the client can open it: the chat shows delivered and read ticks, and a tracked link shows when the invoice itself was viewed.",
          "Note the date you sent it, so you know when to follow up.",
        ],
      },
      {
        type: "p",
        text: "In Invoiceflint the Send menu opens WhatsApp with a prefilled message and the invoice link. You pick the client's chat and send. When the client opens the invoice, you get a notification and the status changes from Sent to Viewed.",
      },
      { type: "h2", text: "What should the WhatsApp message say?" },
      {
        type: "p",
        text: "Keep it short, friendly, and complete. A client should be able to see how much they owe and by when without opening anything.",
      },
      {
        type: "template",
        label: "First message with the invoice",
        text: "Hi [Name], thanks for choosing [Business]! Here's your invoice [INV-0001] for [amount], due [date]: [link]. You can view and download it from the link. Any questions, just reply here.",
      },
      {
        type: "template",
        label: "Friendly nudge after the due date",
        text: "Hi [Name], a quick reminder that invoice [INV-0001] for [amount] was due on [date]. Here's the link again: [link]. If you've already paid, thank you, and please ignore this. Let me know if anything is unclear.",
      },
      { type: "h2", text: "What does a WhatsApp-ready invoice look like?" },
      {
        type: "p",
        text: "Because clients read on a phone, keep the invoice short enough to scan on a small screen. Here is an example for a small cleaning job.",
      },
      {
        type: "table",
        head: ["Line item", "Qty", "Rate", "Amount"],
        rows: [
          ["Deep clean, 2-bedroom apartment", "1", "$180.00", "$180.00"],
          ["Inside oven and fridge", "2", "$25.00", "$50.00"],
          ["Cleaning supplies", "1", "$12.00", "$12.00"],
          ["Total due by Dec 24", "", "", "$242.00"],
        ],
      },
      {
        type: "p",
        text: "In the chat, that becomes one message: the greeting, invoice INV-0042, $242.00 due December 24, and the link. Payment instructions (bank transfer details, your payment app handle, or a payment link) belong on the invoice itself so they stay with the amount.",
      },
      { type: "h2", text: "How do you keep invoicing on WhatsApp professional?" },
      {
        type: "ul",
        items: [
          "Send from your business number. A separate WhatsApp Business account keeps work chats away from personal ones and lets you save common messages as quick replies.",
          "Put the amount and the due date in the message itself, not only in the link or PDF.",
          "Use one invoice per message and one invoice number per invoice, so a client can say 'paid INV-0042' without confusion.",
          "Follow up in the same chat so the invoice and the conversation stay together.",
          "Keep payment details in the invoice rather than scattered across messages.",
          "Avoid sending invoices late at night. A message that arrives at a reasonable hour is more likely to be dealt with straight away.",
        ],
      },
      { type: "h2", text: "Is an invoice sent on WhatsApp a real invoice?" },
      {
        type: "p",
        text: "The channel doesn't change what makes an invoice an invoice. What matters is what the document contains: who is billing whom, what for, how much, when it is due, and how to pay. If your invoice has those details and an invoice number, it works the same whether it arrives by WhatsApp, email, or post. If you charge sales tax, VAT, or GST, or your client needs a formal tax invoice for their accountant, check the rules for your location and make sure the invoice shows the details your tax authority requires.",
      },
      {
        type: "p",
        text: "It also helps to confirm receipt. A quick 'Got it, thanks' from the client, or the Viewed status in your app, tells you the invoice has been seen. If a week passes with no reply, follow up in the same chat with a polite reminder rather than starting a new conversation.",
      },
      { type: "h2", text: "What about clients who don't use WhatsApp?" },
      {
        type: "p",
        text: "Not everyone is on WhatsApp, and some clients prefer email for anything that involves money. Ask which they prefer before the first invoice. Because an Invoiceflint invoice is a link, the same invoice can go out by email, text message, or WhatsApp without being rebuilt. Send it the way the client reads their messages.",
      },
      {
        type: "tip",
        text: "Keep a record of what you sent and when. A saved chat with the invoice link and a reply from the client is useful evidence if a payment is ever disputed.",
      },
      { type: "h2", text: "How Invoiceflint helps" },
      {
        type: "p",
        text: "Invoiceflint lets you create an invoice on your phone, tap Send, and choose WhatsApp, link, email, PDF, or print. Clients open the invoice in a web browser with no app or account, you are notified when they view it, and you can mark it paid as money arrives. It is free to download; Pro adds options such as automatic email reminders.",
      },
    ],
  },
  {
    slug: "how-to-invoice-labor-and-materials",
    title: "How to Invoice for Labor and Materials (Plus Markup)",
    description:
      "How to invoice for labor and materials: itemize each line, price materials with the right markup, and handle tax. Includes a worked example and templates.",
    datePublished: "2026-10-31",
    dateModified: "2026-12-15",
    related: ["how-to-write-an-estimate", "how-to-ask-for-a-deposit", "how-to-invoice-a-client", "how-much-to-charge-for-handyman-work"],
    trades: ["plumbers", "electricians", "auto-mechanics", "carpenters"],
    body: [
      {
        type: "p",
        text: "To invoice for labor and materials, list your labor on its own lines (hours × rate, or a flat price) and your materials on separate lines with a quantity and unit price, then add tax where it applies. Price materials at your cost plus a markup, such as $200 of parts billed at $250 with a 25% markup, so sourcing time and warranty risk are covered.",
      },
      {
        type: "p",
        text: "[Plumbers](/invoice-app/plumbers), [electricians](/invoice-app/electricians), [contractors](/invoice-app/contractors), and [handymen](/invoice-app/handymen) almost always bill both: your time and the things you installed. Showing them clearly makes invoices easier for customers to approve and protects your margin. Below are the three ways to bill labor, how to calculate markup, how to handle customer-supplied parts, a worked invoice with tax, and wording you can copy.",
      },
      { type: "h2", text: "Separate labor from materials" },
      {
        type: "p",
        text: "List labor and materials as separate lines. Customers trust an itemized bill more than a lump sum, tax often applies differently to each, and you can see at a glance which part of the job made money.",
      },
      { type: "h2", text: "Three ways to bill labor" },
      {
        type: "ul",
        items: [
          "Hourly: hours × your rate. Fair for unpredictable work like diagnostics and repairs.",
          "Flat rate: one price for a defined job, such as replacing a faucet. Customers like the certainty, and you're rewarded for working efficiently.",
          "Day rate: common for larger projects and crews.",
        ],
      },
      { type: "h2", text: "Which labor billing method should you use?" },
      {
        type: "table",
        head: ["Situation", "Best method", "Why"],
        rows: [
          ["Troubleshooting, repairs, or unknown scope", "Hourly", "You can't predict the hours, so the customer pays for the time actually worked."],
          ["Defined, repeatable job (replace a faucet, install an outlet)", "Flat rate", "Customer knows the price up front, and you keep the gain when you work efficiently."],
          ["Multi-day project or a crew", "Day rate", "Simple to quote and invoice; avoids tracking every hour per person."],
          ["Big project with phases", "Flat rate plus deposit and progress invoices", "Spreads cash flow over the job instead of waiting for the end."],
        ],
      },
      { type: "h2", text: "How do you list materials on an invoice?" },
      {
        type: "ul",
        items: [
          "Itemize significant materials with a quantity and unit price — '50-gal water heater × 1', 'cable (ft) × 45'.",
          "Group small consumables into one line such as 'fittings and shop supplies'.",
          "Keep the supplier receipts in case a customer questions a price.",
        ],
      },
      { type: "h2", text: "How much should you mark up materials?" },
      {
        type: "p",
        text: "A markup covers the time you spend sourcing, collecting, and storing materials, plus the risk of warrantying them. The price to the customer is your cost × (1 + markup). Markup is not the same as margin: a 25% markup gives a 20% margin. The [markup calculator](/tools/markup-calculator) converts between the two.",
      },
      {
        type: "table",
        head: ["Your cost", "Markup", "Price to customer", "Margin"],
        rows: [
          ["$200", "20%", "$240", "16.7%"],
          ["$200", "25%", "$250", "20.0%"],
          ["$200", "50%", "$300", "33.3%"],
        ],
      },
      {
        type: "p",
        text: "Markups vary widely by trade and job size. Pick a policy, apply it consistently, and be ready to explain it if a customer asks.",
      },
      { type: "h3", text: "Start from the margin you want" },
      {
        type: "p",
        text: "If you know the margin you need, work backward: markup = margin ÷ (1 − margin). A common mistake is to add 30% to cost when you actually wanted a 30% margin, which leaves you short.",
      },
      {
        type: "table",
        head: ["Margin you want", "Markup to apply", "Cost $100 becomes"],
        rows: [
          ["20%", "25.0%", "$125.00"],
          ["30%", "42.9%", "$142.86"],
          ["40%", "66.7%", "$166.67"],
        ],
      },
      { type: "h2", text: "What if the customer supplies the materials?" },
      {
        type: "p",
        text: "Bill labor only, and say so on the invoice with a line such as 'Materials supplied by customer'. That avoids disputes if a part fails: you installed it, but you didn't source it. Many tradespeople also state in the estimate that they don't warranty customer-supplied parts. Put that in writing before the job starts.",
      },
      { type: "h2", text: "Should you show your markup on the invoice?" },
      {
        type: "p",
        text: "Usually no. Show the final price per item, not your cost plus a percentage. Customers are paying for the part delivered and installed, not for your purchase price. The exception is cost-plus contracts, where the agreement says you bill materials at cost plus a stated percentage. In that case, show the supplier cost and the markup as separate columns or lines, and attach receipts if the customer asks.",
      },
      { type: "h2", text: "Handling sales tax" },
      {
        type: "p",
        text: "Whether labor, materials, or both are taxable depends on where you work and the type of job. Some places tax materials but not labor; others tax the whole invoice. Check your local rules, then set your tax up once so it applies the same way every time. Invoiceflint lets you save tax presets, and Invoiceflint Pro supports more than one tax on an invoice.",
      },
      { type: "h2", text: "Example: labor and materials on one invoice" },
      {
        type: "table",
        head: ["Item", "Qty", "Rate", "Amount"],
        rows: [
          ["Service call", "1", "$89.00", "$89.00"],
          ["Labor – replace water heater (hours)", "3", "$95.00", "$285.00"],
          ["50-gal gas water heater", "1", "$1,150.00", "$1,150.00"],
          ["Expansion tank, fittings, and supplies", "1", "$86.40", "$86.40"],
          ["Subtotal", "", "", "$1,610.40"],
        ],
      },
      { type: "h3", text: "Adding tax to the example" },
      {
        type: "p",
        text: "Say your area taxes materials at 7% but not labor (an example rate only; check your own rules). Taxable materials are $1,150.00 + $86.40 = $1,236.40, so tax is $86.55. The service call and labor stay untaxed.",
      },
      {
        type: "table",
        head: ["Line", "Amount"],
        rows: [
          ["Labor and service call (not taxed)", "$374.00"],
          ["Materials (taxed)", "$1,236.40"],
          ["Tax on materials at 7%", "$86.55"],
          ["Total due", "$1,696.95"],
        ],
      },
      { type: "h2", text: "What should the line descriptions say?" },
      {
        type: "p",
        text: "Specific wording prevents questions. Say what was done, where, and with what, instead of just 'repair' or 'parts'.",
      },
      {
        type: "template",
        label: "Line item wording",
        text: "Labor: Replace 50-gal gas water heater in garage, haul away old unit (3 hrs @ $95/hr)\nMaterial: Rheem 50-gal gas water heater, model as quoted (qty 1)\nMaterial: 2-gal expansion tank, flex connectors, gas fittings, and supplies (qty 1)",
      },
      { type: "h2", text: "Common mistakes to avoid" },
      {
        type: "ul",
        items: [
          "Burying materials in a lump 'job total'. Customers question it, and you can't show what was parts versus time.",
          "Forgetting small items. Screws, sealant, and fittings add up, so bill a 'shop supplies' line or a small percentage.",
          "Confusing markup with margin, which quietly cuts your profit.",
          "Charging more than the estimate without telling the customer first. If extra materials are needed mid-job, get approval and note it on the invoice.",
          "Not keeping receipts. If a customer or accountant asks, you'll want proof of what you paid.",
        ],
      },
      { type: "h2", text: "How Invoiceflint handles labor and materials" },
      {
        type: "p",
        text: "In Invoiceflint you add each labor and material line as its own item with a quantity and rate, so totals add up automatically. Save repeat items such as your hourly rate or common parts, and reuse your tax presets on every invoice. Invoiceflint Pro supports more than one tax on an invoice. You can start from an estimate, and when the client accepts it online, convert it to an invoice with one tap so the line items carry over. Then send it by link, email, WhatsApp, or PDF, and get a notification when the client opens it.",
      },
    ],
  },
  {
    slug: "how-to-number-invoices",
    title: "How to Number Invoices: Simple Systems and Examples",
    description:
      "How to number invoices: use a unique, sequential format like INV-0001. See 4 numbering systems with examples and how to fix mistakes or skipped numbers.",
    datePublished: "2026-10-31",
    dateModified: "2026-12-09",
    related: ["how-to-invoice-a-client", "invoice-vs-receipt", "how-to-make-an-invoice-in-excel", "how-to-make-an-invoice-in-google-docs"],
    trades: ["freelancers", "consultants", "contractors", "pest-control"],
    body: [
      {
        type: "p",
        text: "Number invoices with a unique, sequential code that never repeats, such as INV-0001, then INV-0002, then INV-0003. Pick one format, use it for every invoice, and never reuse a number, even when an invoice is cancelled.",
      },
      {
        type: "p",
        text: "An invoice number is how you, your client, and your accountant refer to one specific bill. Good numbering prevents duplicate payments, makes follow-ups unambiguous, and keeps your records tidy at tax time. Some countries also have tax rules that require unique, sequential numbers on tax invoices, so check the rules where you operate.",
      },
      { type: "h2", text: "What makes a good invoice number?" },
      {
        type: "ul",
        items: [
          "Unique: never use the same number twice.",
          "Sequential: each new invoice gets the next number, so a missing one stands out.",
          "Consistent: pick a format and stick with it.",
          "Permanent: don't reuse the number of a cancelled invoice. Mark it void and move on.",
          "Short: clients type these into payment notes and emails, so keep them easy to read aloud.",
        ],
      },
      { type: "h2", text: "What are the most common invoice numbering systems?" },
      {
        type: "table",
        head: ["System", "Example", "Good for", "Watch out for"],
        rows: [
          ["Simple sequential", "INV-0001, INV-0002, INV-0003", "Most small businesses and freelancers", "Says nothing about the client or year"],
          ["Year-based", "2026-001, 2026-002", "Seeing at a glance which year an invoice belongs to", "Restart the count each January and don't mix years"],
          ["Client-based", "ACME-001, ACME-002", "A few large clients billed often", "Gets messy once you have dozens of clients"],
          ["Project-based", "KITCHEN-01, KITCHEN-02", "Contractors billing one project in stages", "Needs a separate code for each new project"],
        ],
      },
      {
        type: "tip",
        text: "If you're unsure, use simple sequential numbers. They're the easiest to keep unique, and you can always add a year or client code later by starting a new format at a clean break.",
      },
      { type: "h2", text: "Which numbering system should you choose?" },
      {
        type: "table",
        head: ["If you...", "Use", "Example"],
        rows: [
          ["Send fewer than 20 invoices a year", "Simple sequential", "INV-0001"],
          ["Send dozens a year and file taxes by calendar year", "Year-based", "2026-014"],
          ["Bill one or two big clients repeatedly", "Client-based", "ACME-007"],
          ["Bill a job in stages (deposit, progress, final)", "Project-based", "KITCHEN-02"],
        ],
      },
      { type: "h2", text: "Does it matter what number you start with?" },
      {
        type: "p",
        text: "No. Starting at 0001 is fine, and so is starting higher. What matters is that the sequence continues without repeats from wherever you begin. Some people start at 1001 so a new business doesn't look brand new, but the number says nothing about how many clients you have, so don't worry about it.",
      },
      { type: "h2", text: "How do you number invoices for staged or recurring jobs?" },
      {
        type: "p",
        text: "Give every invoice its own number, even when several bills belong to one job. A kitchen remodel billed as a deposit, a progress payment, and a final balance is three invoices with three numbers. Put the shared job name in the description or a project reference so the client can still connect them.",
      },
      {
        type: "table",
        head: ["Invoice", "Number", "Description", "Amount"],
        rows: [
          ["Deposit", "INV-0042", "Kitchen remodel: 30% deposit", "$3,000.00"],
          ["Progress payment", "INV-0049", "Kitchen remodel: cabinets installed", "$4,000.00"],
          ["Final balance", "INV-0057", "Kitchen remodel: final balance", "$3,000.00"],
        ],
      },
      {
        type: "p",
        text: "Notice the numbers aren't consecutive. That's correct, because other clients' invoices were issued in between. Each number appears once, and the sequence has no repeats.",
      },
      { type: "h2", text: "Should estimates get invoice numbers too?" },
      {
        type: "p",
        text: "Give estimates their own sequence, such as EST-0001, so they never collide with invoice numbers. Invoiceflint numbers invoices (INV-0001) and estimates (EST-0001) automatically, and when you convert an accepted estimate it creates an invoice with the next invoice number.",
      },
      { type: "h2", text: "What if you make a mistake on a numbered invoice?" },
      {
        type: "ul",
        items: [
          "If an invoice hasn't been sent yet, just correct it.",
          "If it has been sent, don't delete it and reuse the number. Void or cancel it and issue a new invoice with the next number.",
          "If the client has already paid and you need to reduce the amount, issue a credit note that references the original invoice.",
        ],
      },
      {
        type: "template",
        label: "Note to a client when you replace an invoice",
        text: "Hi [Client name], I made an error on invoice INV-0057, so I've cancelled it and issued a corrected invoice, INV-0058, for $[amount]. Please disregard INV-0057 and pay INV-0058 instead. Sorry for the mix-up, and thank you!",
      },
      { type: "h2", text: "How should you number credit notes?" },
      {
        type: "p",
        text: "Treat credit notes as their own document type with their own sequence, such as CN-0001, and reference the original invoice number on each one. For example, a credit note for $150 against INV-0057 would read \"CN-0003, credit against INV-0057\". That keeps your invoice sequence clean and shows exactly which bill was adjusted.",
      },
      { type: "h2", text: "Should you use a separate sequence for each business?" },
      {
        type: "p",
        text: "Yes, if you run more than one business. Each business is its own seller, so give each one its own prefix, such as DOG-0001 for a dog-walking side business and WEB-0001 for freelance web work. Clients then never see a gap that was really another business's invoice, and your books stay separate.",
      },
      { type: "h2", text: "Can the invoice number double as a payment reference?" },
      {
        type: "p",
        text: "Yes, and it helps. Ask clients to write the invoice number in the payment note, whether they pay by bank transfer, check memo, or a payment app. When the money arrives you can match it to the right invoice immediately, which matters most when one client has several unpaid bills.",
      },
      {
        type: "template",
        label: "Payment instruction line to add to your invoice",
        text: "Please include invoice number INV-0057 in your payment note so I can match your payment right away. Thank you!",
      },
      { type: "h2", text: "What should you avoid when numbering invoices?" },
      {
        type: "ul",
        items: [
          "Don't use dates alone, like 120926. Two invoices on the same day collide.",
          "Don't use random numbers. You can't spot a missing invoice in a random list.",
          "Don't switch formats mid-year. If you change systems, start the new one at a clean break and note the change in your records.",
          "Don't number by memory. Keep one running list, or let your invoicing app assign numbers for you.",
        ],
      },
      { type: "h2", text: "What if you skip or lose an invoice number?" },
      {
        type: "p",
        text: "Don't renumber your old invoices to close the gap. Write a short note in your records, such as \"INV-0031 voided, duplicate of INV-0030\", so you or an accountant can explain the gap later. A documented gap is harmless; reusing a number is what causes confusion.",
      },
      { type: "h2", text: "How does Invoiceflint number invoices?" },
      {
        type: "p",
        text: "Invoiceflint assigns invoice and estimate numbers for you, in the formats INV-0001 and EST-0001, so you aren't tracking the last number by hand. Because the numbers are automatic, you can send an invoice from your phone straight after a job without worrying about duplicates. Invoiceflint is free to download, and sending requires Pro, which starts with a free trial.",
      },
    ],
  },
  {
    slug: "can-you-send-an-invoice-through-zelle-venmo-cash-app",
    title: "Can You Send an Invoice Through Zelle, Venmo, or Cash App?",
    description:
      "Zelle, Cash App, and Chime can't send invoices, and Venmo only can from a business profile. Here's how to invoice clients who pay with these apps.",
    datePublished: "2026-11-02",
    dateModified: "2026-11-02",
    related: ["how-to-invoice-a-client", "get-paid-faster-as-a-freelancer", "how-to-send-an-invoice-on-whatsapp", "how-to-send-an-invoice-on-paypal"],
    trades: ["cleaners", "handymen", "tutors"],
    body: [
      {
        type: "p",
        text: "Mostly no: as of November 2026, Zelle, Cash App, and Chime have no invoicing feature, and Venmo only lets you send invoices from a Venmo business profile. The reliable way to bill clients who pay with these apps is to send your own invoice (you can [make one free here](/invoice-generator)) — with the amount, the due date, and exact payment instructions for each app — and let the client pay through the app they already use.",
      },
      {
        type: "p",
        text: "That approach gives you a proper record for taxes and bookkeeping, gives the client something to approve or forward to whoever pays the bills, and keeps you free of card processing fees when clients pay through Zelle. Below is what each app can and can't do today, a ready-to-copy payment section, and an example invoice.",
      },
      { type: "h2", text: "Which payment apps can send an invoice?" },
      {
        type: "p",
        text: "Payment apps are built to move money between people, not to bill customers. Here's how the four most-searched apps compare, based on their own websites and terms as of November 2026.",
      },
      {
        type: "table",
        head: ["App", "Sends invoices?", "Can you request money?", "Business use"],
        rows: [
          ["Zelle", "No", "Yes, from people already enrolled in Zelle", "Only if your bank offers Zelle for your business account"],
          ["Venmo", "Business profiles only, in the app", "Yes", "Business profile: 1.9% + $0.10 per payment received"],
          ["Cash App", "No", "Yes", "Cash App offers a separate Business Account for goods and services payments"],
          ["Chime", "No", "Yes, from other Chime members", "Chime checking is a personal account and not designed for business use"],
        ],
      },
      { type: "h2", text: "Can you send an invoice through Zelle?" },
      {
        type: "p",
        text: "No. Zelle sends and requests money, but it has no invoice feature, and a payment request can only go to someone already enrolled in Zelle. Zelle now runs inside banking apps — it announced in October 2024 that it was phasing out payments in its standalone app — so your client pays from their own bank's app.",
      },
      {
        type: "ul",
        items: [
          "Business accounts: your bank or credit union has to offer Zelle for your business account type, and not every bank that offers Zelle to consumers does.",
          "Fees: Zelle says there are typically no fees for consumers; for small businesses, fees depend on your bank.",
          "No undo: Zelle payments can't be reversed, so put the exact email or phone number you receive with on the invoice.",
        ],
      },
      { type: "h2", text: "Can you send an invoice on Venmo?" },
      {
        type: "p",
        text: "Yes, but only from a Venmo business profile, and only in the Venmo app. A business profile has no monthly or setup fee; Venmo charges the seller 1.9% + $0.10 per payment received. On a personal profile there's no invoice option — you can request money, and if the client marks a payment as goods and services, you pay a 2.99% seller fee.",
      },
      {
        type: "p",
        text: "If you already invoice through PayPal, US clients can pay a PayPal invoice with Venmo. PayPal charges 3.49% + $0.49 for those payments.",
      },
      { type: "h2", text: "Can you send an invoice through Cash App?" },
      {
        type: "p",
        text: "No. Cash App lets you send and request money, and its terms describe a separate Cash App Business Account for receiving payment for goods and services, but there's no invoice feature in the app. If you want a true invoice that clients can pay with Cash App, Square Invoices (from the same parent company, Block) accepts Cash App Pay at 2.9% + 30¢ per invoice on its free plan. Otherwise, send your own invoice and put your $Cashtag in the payment section.",
      },
      { type: "h2", text: "Can you send an invoice through Chime?" },
      {
        type: "p",
        text: "No. Chime's Pay Anyone feature is peer-to-peer: you can send money, and request money from other Chime members, with no fees to send, receive, or cash out. But Chime's deposit account agreements say the checking account is not designed for business use and that Chime may close it if it's being used for business purposes. If clients pay you regularly, a business bank account is the safer place to receive it.",
      },
      { type: "h2", text: "How do you invoice a client who pays by Zelle, Venmo, or Cash App?" },
      {
        type: "ol",
        items: [
          "Create an invoice with your business details, the client's name, a unique invoice number, the date, and a specific due date.",
          "List the work as line items with quantities and rates, so the total is easy to check.",
          "Add a payment section that names each app you accept and the exact handle, email, or phone number to send to.",
          "Ask the client to put the invoice number in the payment memo, so you can match the payment to the invoice.",
          "Send the invoice by text, WhatsApp, or email — wherever the client actually reads messages.",
          "When the money arrives, check the amount and memo, mark the invoice paid, and send a receipt if the client wants one.",
        ],
      },
      { type: "h2", text: "What should the payment section say?" },
      {
        type: "p",
        text: "Most payment-app mix-ups come from vague instructions: the client sends to an old number, picks the wrong Venmo account, or leaves the memo blank. Spell everything out. Copy this into your invoice notes and fill in your details:",
      },
      {
        type: "template",
        label: "Payment instructions for your invoice",
        text: "How to pay — please include invoice number [INV-0042] in the memo.\nZelle: [billing@yourbusiness.com] (shows as [Your Business LLC])\nVenmo: [@YourBusiness] (business profile)\nCash App: [$YourBusiness]\nPayment is due by [November 16, 2026]. Please check the name before you send — Zelle payments can't be reversed.",
      },
      { type: "h2", text: "Example: a cleaning invoice paid by payment app" },
      {
        type: "p",
        text: "Here's what a complete invoice looks like for a house cleaner whose clients pay by Zelle or Venmo. The line items show exactly what was done, and the payment section sits in the notes right below the total.",
      },
      {
        type: "table",
        head: ["Item", "Qty", "Rate", "Amount"],
        rows: [
          ["Deep clean – 3-bed, 2-bath home", "1", "$240.00", "$240.00"],
          ["Inside oven", "1", "$35.00", "$35.00"],
          ["Inside fridge", "1", "$30.00", "$30.00"],
          ["Interior windows", "8", "$5.00", "$40.00"],
          ["Total due by Nov 16, 2026", "", "", "$345.00"],
        ],
      },
      {
        type: "p",
        text: "If the client pays $345 by Zelle with 'INV-0042' in the memo, you can match it in seconds. If you'd received the same $345 through a Venmo business profile instead, Venmo's 1.9% + $0.10 fee would be about $6.66, leaving about $338.34.",
      },
      { type: "h2", text: "What should you text the client?" },
      {
        type: "template",
        label: "Text or WhatsApp message",
        text: "Hi [Name], thanks for having us today! Here's your invoice [INV-0042] for [$345], due [Nov 16]: [link]. You can pay by Zelle, Venmo, or Cash App — the details are at the bottom of the invoice. Please add the invoice number in the memo. Thank you!",
      },
      { type: "h2", text: "Should you use PayPal or Square invoices instead?" },
      {
        type: "p",
        text: "If clients want to pay by card, a payment processor's invoices make sense. If most clients already pay you by Zelle or Venmo, you may not need one. US fees as of November 2026:",
      },
      {
        type: "table",
        head: ["Option", "Real invoices?", "Fee on a paid invoice"],
        rows: [
          ["Zelle", "No", "Typically none for consumers; business fees depend on your bank"],
          ["Venmo business profile", "Yes, in the app", "1.9% + $0.10"],
          ["PayPal Invoicing", "Yes", "3.49% + $0.49 paid with PayPal or Venmo; 2.99% + $0.49 by card"],
          ["Square Invoices (free plan)", "Yes", "3.3% + 30¢ by card; 2.9% + 30¢ with Cash App Pay; 1% (min $1) by ACH"],
        ],
      },
      {
        type: "p",
        text: "On a $345 job, PayPal's card rate would cost you about $10.81 and Square's card rate about $11.69. That's worth paying if card payment gets you paid days sooner; it's money left on the table if your client would happily have sent a Zelle.",
      },
      { type: "h2", text: "Tips for getting paid through payment apps" },
      {
        type: "ul",
        items: [
          "Always send an invoice first, even for small jobs. A payment with no invoice is hard to explain at tax time.",
          "Use one handle per app and keep it the same on every invoice, so clients never send money to an old account.",
          "Never accept an 'overpayment' and refund the difference — it's a common scam pattern on payment apps.",
          "For larger jobs, ask for a deposit before you start and invoice the balance at the end.",
          "Keep your records in one place: the invoice, the payment confirmation, and the date it arrived.",
        ],
      },
      { type: "h2", text: "How Invoiceflint handles payment-app invoices" },
      {
        type: "p",
        text: "Invoiceflint doesn't process payments, so it never takes a cut — your clients pay you directly by Zelle, Venmo, Cash App, or however you prefer. You create the invoice on your phone, add your payment details in the notes, and send it as a link, by email, on WhatsApp, or as a PDF. The client opens it in any browser without installing anything, you get a notification when they view it, and when the money lands you mark the invoice paid so every client's balance stays up to date.",
      },
    ],
  },
  {
    slug: "how-much-to-charge-for-house-cleaning",
    title: "How Much to Charge for House Cleaning (2026 Prices)",
    description:
      "Most US house cleaners charge $25–$50 an hour or $118–$238 a visit. See 2026 prices by home size, add-on rates, and how to work out your own rate.",
    datePublished: "2026-11-02",
    dateModified: "2026-11-02",
    related: ["how-to-write-an-estimate", "how-to-ask-for-a-deposit", "how-much-to-charge-for-lawn-mowing", "how-much-to-charge-for-pressure-washing"],
    trades: ["cleaners", "handymen"],
    body: [
      {
        type: "p",
        text: "Most house cleaners in the US charge $25 to $50 per hour per cleaner, or about $118 to $238 per visit for a standard clean, according to Angi's 2026 cost data. Angi puts the national average at $176 per visit, based on 98,643 projects, with deep cleans and move-out cleans costing more.",
      },
      {
        type: "p",
        text: "Those are averages, not your price. What you should charge depends on your costs, how fast you work, your local market, and the type of clean. Below are the 2026 price ranges by home size, typical add-on prices, a step-by-step way to work out your own rate, and an example invoice you can copy.",
      },
      { type: "h2", text: "How much do house cleaners charge by home size?" },
      {
        type: "p",
        text: "Many cleaning businesses quote by the number of bedrooms because it's easy for clients to understand. These are Angi's 2026 national ranges per visit:",
      },
      {
        type: "table",
        head: ["Home size", "Standard clean", "Deep clean"],
        rows: [
          ["1 bedroom", "$75–$110", "$90–$130"],
          ["2 bedrooms", "$100–$150", "$120–$200"],
          ["3 bedrooms", "$130–$200", "$150–$300"],
          ["4 bedrooms", "$150–$210", "$200–$420"],
        ],
      },
      {
        type: "p",
        text: "Angi notes that many companies add $25 to $35 for each extra bedroom on a standard clean, and that move-out cleaning — the most thorough option — can cost up to $500. Prices vary a lot by city: Angi's local guides show a 2-bedroom standard clean at $60–$160 in Los Angeles and $110–$200 in Houston, so check what cleaners near you actually charge.",
      },
      { type: "h2", text: "Should I charge by the hour, per clean, or per square foot?" },
      {
        type: "table",
        head: ["Pricing method", "Typical 2026 rate", "Best for", "Watch out for"],
        rows: [
          ["Hourly", "$25–$50 per cleaner (Angi)", "First visits, deep cleans, homes you haven't seen", "Clients worry about the clock; you earn less as you get faster"],
          ["Flat rate per clean", "$118–$238 per visit (Angi)", "Recurring clients and standard cleans", "Underquoting a messy home — do a walkthrough or ask for photos"],
          ["Per square foot", "$0.10–$0.17 regular, $0.11–$0.30 deep, $0.22–$0.33 move-out (HomeGuide)", "Large homes, empty move-out units", "Square footage ignores clutter, pets, and bathrooms"],
        ],
      },
      {
        type: "p",
        text: "A common approach is to work out an hourly rate for yourself, then turn it into a flat price per home by estimating how long each clean takes. Clients get a predictable price, and you get paid for your time.",
      },
      { type: "h2", text: "How do I work out my own hourly rate?" },
      {
        type: "p",
        text: "Start from what you need to earn, not from what the cleaner down the street charges. Here's the math, with example numbers for a solo cleaner — swap in your own:",
      },
      {
        type: "ol",
        items: [
          "Set a yearly profit goal. Example: $46,000 before income tax.",
          "Add your yearly business costs: supplies, gas and vehicle costs, insurance, phone, and software. Example: $4,800.",
          "Estimate billable hours, not working hours. Travel, quoting, and admin aren't billable. Example: 25 cleaning hours a week × 48 weeks = 1,200 hours.",
          "Divide: ($46,000 + $4,800) ÷ 1,200 hours = $42.33 per hour. Round up to $45.",
          "Remember self-employment tax. The IRS rate is 15.3% (12.4% Social Security plus 2.9% Medicare) on 92.35% of your net profit. On $46,000 of profit that's about $6,500, which is why your rate has to be well above what an employee would earn per hour.",
          "Sanity-check against your market. $45 sits near the top of Angi's $25–$50 range, which is reasonable if you're insured, reliable, and bring your own supplies. If it's far above local prices, look for ways to cut travel time or costs before cutting your rate.",
        ],
      },
      { type: "h2", text: "How do I turn my hourly rate into a flat price?" },
      {
        type: "p",
        text: "Time a few cleans of each type, then multiply by your hourly rate. With a $45 rate and these example times for a solo cleaner:",
      },
      {
        type: "table",
        head: ["Job (3-bed, 2-bath home)", "Your time", "× $45/hour", "Angi 2026 range"],
        rows: [
          ["Recurring standard clean", "3 hours", "$135", "$130–$200"],
          ["First-time deep clean", "5 hours", "$225", "$150–$300"],
          ["Move-out clean (empty home)", "7 hours", "$315", "Up to $500"],
        ],
      },
      {
        type: "tip",
        text: "Price the first visit as a deep clean, even if the client wants regular service. The first clean almost always takes longer, and once the home is in good shape your recurring price holds up.",
      },
      { type: "h2", text: "How much should I charge for add-ons?" },
      {
        type: "p",
        text: "Extras that aren't part of a standard clean should be priced and invoiced separately, so they don't quietly become 'included.' HomeGuide's typical ranges:",
      },
      {
        type: "table",
        head: ["Add-on", "Typical price"],
        rows: [
          ["Inside the oven", "$15–$35"],
          ["Inside the fridge", "$12–$50"],
          ["Interior windows", "$4–$7 per window"],
          ["Laundry", "$5–$20 per load"],
        ],
      },
      { type: "h2", text: "Should I give a discount for recurring cleaning?" },
      {
        type: "p",
        text: "Many cleaning companies do, because a weekly or biweekly client fills your calendar and their home is quicker to clean. Angi's Phoenix cost guide, for example, says most companies there offer 10% to 20% off recurring service, with bigger discounts for more frequent visits. If you offer one, show it on the invoice — either as a lower rate or as a separate discount line — so the client sees what they're saving.",
      },
      { type: "h2", text: "What does a house cleaning invoice look like?" },
      {
        type: "p",
        text: "Here's a monthly invoice for a new client in a 3-bedroom home: a first-time deep clean, then two biweekly standard cleans at $135 with a 10% recurring discount, plus add-ons.",
      },
      {
        type: "table",
        head: ["Item", "Qty", "Rate", "Amount"],
        rows: [
          ["Initial deep clean – Oct 3", "1", "$225.00", "$225.00"],
          ["Biweekly standard clean – Oct 17, Oct 31 (10% recurring rate)", "2", "$121.50", "$243.00"],
          ["Inside oven – Oct 3", "1", "$30.00", "$30.00"],
          ["Interior windows – Oct 3", "10", "$5.00", "$50.00"],
          ["Total due by Nov 14, 2026", "", "", "$548.00"],
        ],
      },
      {
        type: "p",
        text: "Some states charge sales tax on cleaning services, so check with your state's tax agency and add a tax line before the total if it applies. Keep the visit dates on each line — they answer most 'what is this charge for?' questions before the client asks.",
      },
      { type: "h2", text: "How do I send a quote to a new cleaning client?" },
      {
        type: "p",
        text: "Send the price in writing before the first visit, with what's included and what costs extra. A short message plus [an estimate](/guides/how-to-write-an-estimate) works well:",
      },
      {
        type: "template",
        label: "Quote message for a new cleaning client",
        text: "Hi [Name], thanks for showing me around today! Here's my quote for your [3-bed, 2-bath] home:\n- First visit (deep clean): [$225]\n- Biweekly standard clean after that: [$121.50] per visit (includes my 10% recurring discount)\n- Optional extras: inside oven [$30], inside fridge [$30], interior windows [$5] each\nI bring all supplies. I invoice at the end of each month, payable within 14 days. You can review and accept the estimate here: [link]. Let me know if you have any questions!",
      },
      { type: "h2", text: "What should I include on a cleaning invoice?" },
      {
        type: "ul",
        items: [
          "Your business name, contact details, and a unique invoice number.",
          "The client's name and the property address.",
          "Each visit's date and type of clean: standard, deep, or move-out.",
          "Add-ons as separate lines with quantities.",
          "Any recurring discount, and sales tax if your state requires it.",
          "A clear due date and how to pay.",
          "Your cancellation or lockout policy, if you charge one.",
        ],
      },
      { type: "h2", text: "How Invoiceflint helps you price and invoice cleaning jobs" },
      {
        type: "p",
        text: "In Invoiceflint, a [cleaning business invoice app](/invoice-app/cleaners), you save your standard clean, deep clean, and add-ons as items with your rates, so a quote or invoice takes a few taps on your phone. Send the estimate as a link; the client can accept it in any browser without installing an app, and you convert the accepted estimate into an invoice with one tap. You'll get a notification when the client opens it, and Invoiceflint Pro can send automatic email reminders if a payment runs late.",
      },
    ],
  },
  {
    slug: "how-much-to-charge-for-pressure-washing",
    title: "How Much to Charge for Pressure Washing (2026 Prices)",
    description:
      "Pressure washing costs about $0.10–$0.50 per sq ft, or $312 for an average house. See 2026 prices, how to set your own rate, and a sample invoice.",
    datePublished: "2026-11-06",
    dateModified: "2026-11-06",
    related: ["how-to-write-an-estimate", "how-much-to-charge-for-house-cleaning", "how-to-invoice-labor-and-materials", "how-much-to-charge-for-handyman-work"],
    trades: ["landscapers", "handymen", "cleaners"],
    body: [
      {
        type: "p",
        text: "Most pressure washing in the US is priced at about $0.10 to $0.50 per square foot, and Angi's 2026 data puts the national average for washing a whole house at $312, based on 51,092 projects reported by Angi pros. A driveway typically runs $100 to $350, and some companies bill $60 to $125 per hour instead.",
      },
      {
        type: "p",
        text: "Those figures are a starting point, not your price. Below are the 2026 price ranges for houses and driveways, how to choose between per-square-foot, hourly, and flat pricing, a way to work out a rate that covers your costs, and a sample invoice you can copy. Prices are as of November 2026 and vary a lot by city.",
      },
      { type: "h2", text: "How much do pressure washing companies charge for a house?" },
      {
        type: "p",
        text: "Angi's 2026 house-washing data gives these ranges by the number of stories, which is the easiest way to quote a house over the phone:",
      },
      {
        type: "table",
        head: ["House size", "Typical price range (Angi, 2026)"],
        rows: [
          ["One story", "$150–$750"],
          ["Two stories", "$400–$1,400"],
          ["Three stories", "$700–$1,800"],
          ["National average, all houses", "$312"],
        ],
      },
      {
        type: "p",
        text: "The ranges are wide because siding material, how dirty the house is, and local demand all move the price. Angi's city pages show the same spread: a 2,000-square-foot house is estimated at $166–$829 in Atlanta and $225–$1,123 in Washington, D.C. Look up what competitors near you charge before you commit to a number.",
      },
      { type: "h2", text: "How much do you charge to pressure wash a driveway?" },
      {
        type: "table",
        head: ["Source", "Driveway price", "Per square foot"],
        rows: [
          ["Angi (2026)", "$100–$350, average $210", "$0.20–$0.40 in Angi's house-washing guide"],
          ["HomeGuide (2026)", "$100–$350 for a standard two-car driveway", "$0.08–$0.35 for basic cleaning"],
        ],
      },
      {
        type: "p",
        text: "Both sources agree on the same $100 to $350 band. Angi adds that heavy oil stains need extra work, such as a cleaning solution on top of the wash, so a badly stained driveway can cost more than a clean one of the same size. Larger or dirtier driveways can reach $500.",
      },
      { type: "h2", text: "Should I charge per square foot, by the hour, or a flat rate?" },
      {
        type: "table",
        head: ["Method", "Typical rate", "Best for", "Watch out for"],
        rows: [
          ["Per square foot", "$0.10–$0.50 (Angi, 2026)", "Driveways, patios, fences, and other flat surfaces you can measure", "Stains, steep slopes, and hard-to-reach areas take longer than the area suggests"],
          ["Hourly", "$60–$125 per hour (Angi); HomeGuide cites $50–$160", "Odd jobs, mixed surfaces, and small add-ons", "Clients may feel the clock is running, and you earn less as you get faster"],
          ["Flat rate per job", "Whole-house averages around $312 (Angi)", "Houses and repeat customers", "Underquoting a dirty or multi-story job; look at photos or visit first"],
        ],
      },
      {
        type: "p",
        text: "A practical approach: measure the area, price it per square foot, then check the result against how long the job should take at your hourly rate. If the two numbers are far apart, adjust before you send the quote.",
      },
      { type: "h2", text: "How do I work out a rate that covers my costs?" },
      {
        type: "p",
        text: "Market averages ignore your equipment, fuel, and insurance. Here's a simple way to price from your own costs, with example numbers you should replace with yours:",
      },
      {
        type: "ol",
        items: [
          "Estimate the job time, including driving and setup. Example: a two-story house wash takes 3 hours on site plus 1 hour of travel and setup, so 4 hours.",
          "Add your labor at the hourly rate you want to earn. Example: 4 hours × $45 = $180.",
          "Add direct costs for the job: fuel, cleaning solution, and your share of equipment wear. Example: $35.",
          "That is your break-even cost: $215.",
          "Add your profit margin. To get a 30% margin, divide by 0.70 instead of multiplying by 1.30: $215 ÷ 0.70 = $307.",
          "Compare with local prices. $307 is right at Angi's $312 national average for a house, so the quote is realistic. If your number is far above local prices, look for ways to cut travel time before cutting your rate.",
        ],
      },
      {
        type: "tip",
        text: "Set a minimum job charge so a small driveway or a single set of steps still pays for your travel and setup time. Pick a number that covers at least an hour of travel and setup, and say it in your quote.",
      },
      { type: "h2", text: "What factors change a pressure washing price?" },
      {
        type: "ul",
        items: [
          "Surface and material: concrete and asphalt are usually cheaper to clean than pavers or gravel, which are more delicate or harder to work on.",
          "Condition: heavy oil stains, mold, or years of buildup mean extra passes or a pre-treatment.",
          "Size and height: two- and three-story houses cost more because of ladder work and extra time.",
          "Access and water: long hoses, steep drives, or no water spigot nearby add time.",
          "Your location: Angi's city pages show prices in places like Seattle and Los Angeles that differ from the national average.",
          "Extras: sealing, stain removal, or gutter brightening should be quoted as separate lines.",
        ],
      },
      { type: "h2", text: "What does a pressure washing invoice look like?" },
      {
        type: "p",
        text: "Here's an example invoice for a two-story house and a driveway, using the example rates above. The line items are illustrative, so use your own prices:",
      },
      {
        type: "table",
        head: ["Item", "Qty", "Rate", "Amount"],
        rows: [
          ["House wash – two-story, vinyl siding", "1", "$310.00", "$310.00"],
          ["Driveway wash – 500 sq ft concrete", "500", "$0.30", "$150.00"],
          ["Oil stain pre-treatment – 2 spots", "2", "$20.00", "$40.00"],
          ["Total due within 14 days", "", "", "$500.00"],
        ],
      },
      {
        type: "p",
        text: "Add a sales tax line if your state taxes pressure washing services; rules differ by state, so check with your state's tax agency. Putting the surface type and square footage on each line shows the client how you got the price.",
      },
      { type: "h2", text: "How do I send a pressure washing quote?" },
      {
        type: "template",
        label: "Pressure washing quote message",
        text: "Hi [Name], thanks for having me take a look at your home today. Here's my quote:\n- House wash ([two-story], [vinyl siding]): [$310]\n- Driveway wash ([500] sq ft): [$150]\n- Oil stain pre-treatment: [$20] per spot\nTotal: [$460], plus any stain treatment you'd like. I bring my own equipment and water supply. I invoice when the job is finished, payable within [14] days. You can review and accept the quote here: [link]. Let me know if you have any questions!",
      },
      { type: "h2", text: "What should a pressure washing invoice include?" },
      {
        type: "ul",
        items: [
          "Your business name, contact details, and a unique invoice number.",
          "The client's name and the property address.",
          "The date of service and each surface cleaned.",
          "Square footage or a clear description for each line.",
          "Extras such as stain treatment or sealing on separate lines.",
          "Sales tax if your state requires it.",
          "A due date and how the client can pay.",
        ],
      },
      { type: "h2", text: "How Invoiceflint helps you quote and invoice pressure washing jobs" },
      {
        type: "p",
        text: "In Invoiceflint, you can save your house wash, driveway wash, and extras as items with your own rates, so a quote or invoice (see [how to write an estimate](/guides/how-to-write-an-estimate)) takes a few taps on your phone. Send the estimate as a link; the client can accept it in a web browser without installing an app, and you can convert an accepted estimate into an invoice with one tap. You get a notification when the client opens it, and Invoiceflint Pro can send automatic email reminders if a payment runs late.",
      },
    ],
  },
  {
    slug: "invoice-vs-bill",
    title: "Invoice vs. Bill: What's the Difference?",
    description:
      "Invoice vs. bill: same request for payment, seen from two sides. Learn how bills, statements, and purchase orders differ, with an example of each.",
    datePublished: "2026-11-11",
    dateModified: "2026-11-11",
    related: ["invoice-vs-receipt", "estimate-vs-invoice", "how-to-invoice-a-client", "invoice-vs-purchase-order"],
    trades: ["freelancers", "contractors", "consultants"],
    body: [
      {
        type: "p",
        text: "An invoice and a bill are usually the same document seen from opposite sides: the seller sends an invoice, and the buyer records it as a bill to pay. In everyday speech, \"bill\" is also used for any payment request, such as a utility or credit card bill, while \"invoice\" is the word businesses use for a formal, itemized request for payment.",
      },
      {
        type: "p",
        text: "The terms overlap, and sources do not always agree on exact definitions. This guide explains how they are commonly used, how statements and purchase orders fit in, and which document you should send as a freelancer or small business.",
      },
      { type: "h2", text: "What is the difference between an invoice and a bill?" },
      {
        type: "p",
        text: "The difference is mostly about who is talking. If you are the seller, you send an invoice. If you are the buyer, the same document lands in your accounts payable as a bill. Accounting software often uses this wording: you create invoices for money coming in and enter bills for money going out.",
      },
      {
        type: "table",
        head: ["", "Invoice", "Bill"],
        rows: [
          ["Who uses the word", "The seller or service provider", "The buyer, or consumers in general"],
          ["Direction of money", "Money you are owed", "Money you owe"],
          ["Typical detail", "Itemized lines, quantities, rates, tax, due date", "Often a single amount, but can be itemized"],
          ["Typical examples", "A contractor's invoice for a kitchen repair", "An electric bill, a phone bill, a vendor bill you enter to pay"],
          ["Which to put on your document", "\"Invoice\" is the standard title", "Rarely used as a title for business-to-business work"],
        ],
      },
      { type: "h2", text: "Should I title my document \"invoice\" or \"bill\"?" },
      {
        type: "p",
        text: "Title it \"Invoice\". It is the standard word for itemized work billed to a client, accountants and bookkeepers recognize it, and clients know it means a payment is expected. \"Bill\" is fine in casual conversation (\"I'll send you the bill\"), but the document itself should say Invoice, carry an invoice number, and show a due date.",
      },
      { type: "h2", text: "What is the difference between an invoice and a statement?" },
      {
        type: "p",
        text: "An invoice covers one sale or job. A statement summarizes an account over a period, usually a month, listing every invoice, payment, and the balance still due. Credit card statements and monthly account summaries are the familiar examples.",
      },
      {
        type: "ul",
        items: [
          "Send an invoice when a job is done or a milestone is reached.",
          "Send a statement when a repeat client has several open invoices and you want a single overview of what is owed.",
          "A statement is not a replacement for invoices. The client still needs the itemized invoice for each job.",
        ],
      },
      { type: "h2", text: "What is the difference between an invoice and a purchase order?" },
      {
        type: "p",
        text: "A purchase order (PO) comes from the buyer before the work starts. It says what the buyer wants to purchase and often sets a PO number. Your invoice comes after delivery and asks for payment. Larger clients and government or institutional buyers often require the PO number on your invoice so their accounts team can match the two.",
      },
      {
        type: "p",
        text: "How binding a PO is depends on the contract and the jurisdiction, so check your agreement if it matters. For most small jobs, treat the PO as the client's authorization to proceed and quote its number on your invoice.",
      },
      { type: "h2", text: "How do the documents fit together in one job?" },
      {
        type: "p",
        text: "Here is the usual order for a job, with the document each side handles at each step.",
      },
      {
        type: "table",
        head: ["Step", "Document", "Who sends it", "Purpose"],
        rows: [
          ["1", "Estimate or quote", "Seller", "Proposes the price before work begins"],
          ["2", "Purchase order", "Buyer", "Authorizes the purchase (mainly larger clients)"],
          ["3", "Invoice", "Seller", "Requests payment after the work"],
          ["4", "Bill", "Buyer's side", "The same invoice, entered by the buyer to be paid"],
          ["5", "Statement", "Seller", "Summarizes open invoices over a period"],
          ["6", "Receipt", "Seller", "Confirms payment was received"],
        ],
      },
      {
        type: "p",
        text: "For more on the first and last steps, see our guides on [estimates versus invoices](/guides/estimate-vs-invoice) and [invoices versus receipts](/guides/invoice-vs-receipt).",
      },
      { type: "h2", text: "What does a proper invoice include?" },
      {
        type: "ol",
        items: [
          "The word \"Invoice\" and a unique invoice number.",
          "Your business name and contact details, and the client's name and address.",
          "The invoice date and the due date.",
          "The client's PO number, if they gave you one.",
          "Itemized lines with description, quantity, rate, and amount.",
          "Subtotal, any discount, tax, and the total due.",
          "How to pay, plus your payment terms.",
        ],
      },
      {
        type: "p",
        text: "Here is a short worked example of an invoice for a small repair job.",
      },
      {
        type: "table",
        head: ["Line item", "Qty", "Rate", "Amount"],
        rows: [
          ["Replace kitchen faucet (labor)", "2 hrs", "$75.00", "$150.00"],
          ["Faucet and supply lines (materials)", "1", "$89.00", "$89.00"],
          ["Subtotal", "", "", "$239.00"],
          ["Sales tax (if applicable in your state)", "", "", "Varies"],
          ["Total due by the due date", "", "", "$239.00 plus tax"],
        ],
      },
      { type: "h2", text: "Which document should I send for common situations?" },
      {
        type: "table",
        head: ["Situation", "Send this", "Why"],
        rows: [
          ["You finished a one-off job", "Invoice", "It itemizes the work and sets a due date."],
          ["The client wants a price before you start", "Estimate or quote", "Nothing is owed yet. See our estimate vs. invoice guide."],
          ["A repeat client has three unpaid jobs", "Statement, plus the invoices", "The statement shows the total balance; the invoices hold the detail."],
          ["A large client sends you a PO number", "Invoice with the PO number on it", "Their accounts team can match it to the order and pay faster."],
          ["The client has paid", "Receipt", "It confirms payment. See our invoice vs. receipt guide."],
          ["A client asks you to \"send the bill\"", "Invoice", "It is the same request in the format their accountant expects."],
        ],
      },
      { type: "h2", text: "What mistakes do people make with these documents?" },
      {
        type: "ul",
        items: [
          "Sending a bare amount with no description. Clients question totals they cannot trace, which delays payment.",
          "Skipping the invoice number. Without one, you and your client cannot refer to a specific document, and duplicates are easy to miss.",
          "Leaving off the due date. \"Payable on receipt\" or \"Net 14\" gives the client a clear deadline.",
          "Treating a statement as the only record. Keep the original invoices for each job; your accountant will want them.",
          "Forgetting the PO number when a client requires one. Their accounts team may reject or hold an invoice that cannot be matched to an order.",
        ],
      },
      {
        type: "tip",
        text: "Whatever you call it, keep one consistent system: estimate first, invoice after the work, receipt after payment. Clients quickly learn what to expect from you.",
      },
      { type: "h2", text: "Can I send a bill instead of an invoice?" },
      {
        type: "p",
        text: "You can, and a client will still understand it. But an itemized invoice with a number and due date is easier for you to track, easier for the client to file, and easier to follow up on if payment is late. If a client asks you to \"just send a bill\", send an invoice. It is the same request, in the format their accountant expects.",
      },
      {
        type: "template",
        label: "Message to send with the invoice",
        text: "Hi [Client name], thanks again for having me out. Your invoice [INV-0042] for $[total] is attached. It's due on [date]. If your accounts team needs a PO number on it, let me know and I'll reissue it. Thank you!",
      },
      { type: "h2", text: "How Invoiceflint helps with invoices and estimates" },
      {
        type: "p",
        text: "Invoiceflint creates the two documents most small businesses need: estimates and invoices. Build either on your phone, send it as a link, by email, by WhatsApp, or as a PDF, and get a notification when the client opens it. Clients can accept an estimate online, and you can convert it to an invoice with one tap. Each invoice moves through Draft, Sent, Viewed, and Paid so you can see what is still owed. Invoiceflint Pro can export client statements as CSV or PDF for your accountant.",
      },
    ],
  },
  {
    slug: "how-much-to-charge-for-lawn-mowing",
    title: "How Much to Charge for Lawn Mowing (2026 Rates)",
    description:
      "Lawn mowing typically costs $43–$70 per visit, or $32–$68 per hour. See 2026 rates by lot size, how to set your price, and a sample invoice.",
    datePublished: "2026-11-18",
    dateModified: "2026-11-18",
    related: ["how-to-write-an-estimate", "how-much-to-charge-for-pressure-washing", "how-to-invoice-labor-and-materials", "how-much-to-charge-for-handyman-work"],
    trades: ["landscapers", "handymen", "contractors"],
    body: [
      {
        type: "p",
        text: "Most lawn mowing pros charge about $43 to $70 per visit for a standard residential lawn, or $32 to $68 per hour, according to LawnStarter's 2026 pricing guide. Housecall Pro puts the typical per-visit range for a standard property at $45 to $90, including edging, trimming, and blowing clippings off hard surfaces.",
      },
      {
        type: "p",
        text: "Those numbers are national benchmarks, not your price. Below are 2026 rates by lot size, the three ways to price a lawn, a simple formula that covers your own costs, a sample invoice, and a message you can send to a new customer. Figures are as of November 2026 and vary a lot by city and season.",
      },
      { type: "h2", text: "How much do you charge to mow a lawn?" },
      {
        type: "p",
        text: "Here is what published 2026 sources report. The sources are pricing-software and marketplace companies, so treat them as directional and compare with what competitors near you actually charge.",
      },
      {
        type: "table",
        head: ["Source (2026)", "What it reports"],
        rows: [
          ["LawnStarter", "$43–$70 per visit; $32–$68 per hour; $0.01–$0.06 per square foot"],
          ["Housecall Pro", "$45–$90 per visit for standard residential lawns; $35–$68 per hour for unpredictable or overgrown jobs"],
          ["Lawn Love", "About $45–$75 per visit, with most people paying around $60"],
        ],
      },
      { type: "h2", text: "How much should I charge by lot size?" },
      {
        type: "p",
        text: "Lot size is the easiest way to quote a weekly mow. Housecall Pro lists these per-visit ranges for weekly service:",
      },
      {
        type: "table",
        head: ["Lot size", "Typical price per visit"],
        rows: [
          ["Under 1/4 acre", "$41–$65"],
          ["1/4 to 1/2 acre", "$49–$95"],
          ["1/2 to 1 acre", "$59–$130"],
        ],
      },
      {
        type: "p",
        text: "For larger properties, Jobber's guide cites roughly $150 to $200 per acre and notes that the per-acre rate usually drops as the lawn gets bigger. Region matters as much as size: one source notes that the same quarter-acre lawn can cost $45 to $55 in San Antonio and $80 to $90 in Seattle or Boston.",
      },
      { type: "h2", text: "Should I charge per visit, by the hour, or by square foot?" },
      {
        type: "table",
        head: ["Method", "Typical rate", "Best for", "Watch out for"],
        rows: [
          ["Flat rate per visit", "$43–$70 (LawnStarter)", "Weekly or biweekly customers with a regular lawn", "Underquoting a lawn with slopes, gates, or lots of obstacles"],
          ["Hourly", "$32–$68", "First cuts, overgrown lawns, and one-time jobs", "Customers may watch the clock; you earn less as you get faster"],
          ["Per square foot", "$0.01–$0.06", "Large open lawns where you can measure the area", "Tiny numbers make it easy to misprice; check against your hourly math"],
        ],
      },
      {
        type: "p",
        text: "Many pros use a flat rate for recurring customers and switch to hourly for an overgrown first cut, since the time it takes is hard to predict.",
      },
      { type: "h2", text: "How do I work out a price that covers my costs?" },
      {
        type: "p",
        text: "Benchmarks ignore your fuel, equipment, and insurance. Price from your own numbers instead. The figures below are examples; replace them with yours:",
      },
      {
        type: "ol",
        items: [
          "Estimate time per visit, including driving and loading. Example: 35 minutes mowing, edging, and blowing, plus 15 minutes of travel, so about 50 minutes.",
          "Multiply by the hourly rate you want to earn. Example: 50 minutes at $40 per hour is about $33.",
          "Add direct costs per visit: fuel, trimmer line, blade wear, and your share of equipment and insurance. Example: $8.",
          "Your break-even is $41.",
          "Add profit. For a 30% margin, divide by 0.70: $41 ÷ 0.70 = about $59.",
          "Compare with local prices. $59 sits inside the $49–$95 range for a 1/4 to 1/2 acre lot, so the quote is realistic.",
        ],
      },
      {
        type: "tip",
        text: "Set a minimum charge per stop so a tiny yard still pays for your drive and setup. Route density matters: five lawns on one street earn more per hour than five lawns across town at the same price.",
      },
      { type: "h2", text: "What factors change what I should charge?" },
      {
        type: "ul",
        items: [
          "Lot size and shape: open rectangles are fast; many beds, trees, and fences slow you down.",
          "Slopes and obstacles: hills, uneven ground, and decorative hardscaping all add time.",
          "Grass condition: tall or overgrown grass is usually a custom quote or an hourly job, not the standard visit price.",
          "Frequency: weekly customers cost less per visit than one-time jobs, because grass is shorter and routes are predictable.",
          "Included services: edging, trimming, and blowing are often bundled; bagging, hauling, and leaf removal should be separate lines.",
          "Location and season: prices differ between cities, and many areas mow less often in winter, so many pros bill a flat monthly amount for the season.",
        ],
      },
      { type: "h2", text: "What does a lawn mowing invoice look like?" },
      {
        type: "p",
        text: "Here is an example monthly invoice for a weekly customer with a 1/3-acre lot. The prices are illustrative, so use your own:",
      },
      {
        type: "table",
        head: ["Item", "Qty", "Rate", "Amount"],
        rows: [
          ["Weekly mow, edge, and blow – 123 Oak St (Nov 3, 10, 17, 24)", "4", "$60.00", "$240.00"],
          ["Leaf cleanup – front and back yard", "1", "$85.00", "$85.00"],
          ["Total due within 14 days", "", "", "$325.00"],
        ],
      },
      {
        type: "p",
        text: "List each service date so the customer can see what they are paying for, and add sales tax only if your state taxes lawn services, which differs by state. Check with your state's tax agency.",
      },
      { type: "h2", text: "How do I quote a new lawn mowing customer?" },
      {
        type: "template",
        label: "Lawn mowing quote message",
        text: "Hi [Name], thanks for getting in touch. Based on the size of your lawn at [address], here is my quote:\n- Weekly mow, edge, trim, and blow clippings off paths and driveway: [$60] per visit\n- First cut if the grass is more than [6] inches tall: [$XX], quoted after I see it\n- Leaf cleanup in the fall: [$85] per visit\nI'd bill monthly, with payment due within [14] days. You can review and accept this quote here: [link]. Let me know if you have any questions!",
      },
      { type: "h2", text: "What should a lawn mowing invoice include?" },
      {
        type: "ul",
        items: [
          "Your business name, contact details, and a unique invoice number.",
          "The customer's name and the property address.",
          "Each service date and what was done (mow, edge, trim, blow).",
          "Extras like leaf cleanup or bagging as separate lines.",
          "Sales tax if your state requires it.",
          "A due date and how the customer can pay.",
        ],
      },
      { type: "h2", text: "How Invoiceflint helps with lawn mowing invoices" },
      {
        type: "p",
        text: "In Invoiceflint, a [lawn care and landscaping invoice app](/invoice-app/landscapers), you can save your weekly mow, first cut, and leaf cleanup as items with your own rates, then build a quote or invoice from your phone in a few taps. Send it as a link, by email, or on WhatsApp; the customer can view or accept it in a web browser without installing an app, and you can convert an accepted estimate into an invoice with one tap. You get a notification when it is opened, and Invoiceflint Pro can send automatic email reminders when a payment runs late.",
      },
    ],
  },
  {
    slug: "how-to-send-an-invoice-on-paypal",
    title: "How to Send an Invoice on PayPal (Steps, Fees, Tips)",
    description:
      "How to send an invoice on PayPal in 6 steps, what it costs (3.49% + $0.49 per paid invoice), and what to add so clients pay faster. Includes a sample.",
    datePublished: "2026-11-23",
    dateModified: "2026-11-23",
    related: ["can-you-send-an-invoice-through-zelle-venmo-cash-app", "how-to-invoice-a-client", "invoice-payment-terms"],
    trades: ["freelancers", "handymen", "cleaners"],
    body: [
      {
        type: "p",
        text: "To send an invoice on PayPal, log in, choose Send and Request, then Send an invoice (on the website), or tap Request, then Send an invoice in the mobile app. Add your customer's email, the line items and a due date, then press Send and PayPal emails them a link to view and pay.",
      },
      {
        type: "p",
        text: "Sending is free; PayPal takes its fee only when the invoice gets paid. This guide covers the steps, what the fees look like in dollars as of November 2026, how to handle partial payments, reminders and cash, and what to add so the invoice actually gets paid.",
      },
      { type: "h2", text: "How do you send an invoice on PayPal, step by step?" },
      {
        type: "p",
        text: "PayPal's menu names have changed over the years and differ slightly between the website, the PayPal app, and the PayPal Business app, so look for the closest match if a label is different on your screen.",
      },
      {
        type: "ol",
        items: [
          "Log in to your PayPal account on the website, or open the app.",
          "On the website, click Send and Request, then Send an invoice. In the app, tap Request, then Send an invoice. The PayPal Business app puts it under its menu as Create an Invoice.",
          "Enter the customer's email address and name.",
          "Add each item or service with a description, quantity and price, plus any discount or tax.",
          "Set the invoice date and due date, add notes (your payment terms and any instructions), and attach files if needed.",
          "Preview the invoice, then press Send. The customer gets an email with a link to view and pay it.",
        ],
      },
      {
        type: "tip",
        text: "PayPal also has a quick invoice option on mobile for fast, simple requests. The customer still receives a full invoice with your default business information.",
      },
      { type: "h2", text: "How much does it cost to send a PayPal invoice?" },
      {
        type: "p",
        text: "PayPal says sending an invoice costs nothing. You pay only when a customer pays it, and the rate depends on how they pay. For US dollar invoices, PayPal's fee schedule lists these rates as of November 2026:",
      },
      {
        type: "table",
        head: ["How the customer pays", "Fee on a paid invoice", "You keep on a $400 invoice"],
        rows: [
          ["PayPal, Venmo, or PayPal guest checkout", "3.49% + $0.49", "$385.55"],
          ["Debit or credit card, Apple Pay, other wallets", "2.99% + $0.49", "$387.55"],
        ],
      },
      {
        type: "p",
        text: "Fees change and vary by country, so confirm the current rates on PayPal's fee page before you price a job. Compared with Zelle, which typically has no consumer fee, a PayPal invoice costs you roughly 3 percent. That is the price of letting a client pay by card without having to message you for your details.",
      },
      { type: "h2", text: "Does the customer need a PayPal account to pay?" },
      {
        type: "p",
        text: "Generally no. PayPal's help describes the flow for a customer without an account: open the email, select View and Pay Invoice, then choose Pay with Debit or Credit Card. Some regions or payment methods may still ask the customer to register, so don't promise a client it will always work.",
      },
      { type: "h2", text: "What should you put on a PayPal invoice?" },
      {
        type: "p",
        text: "PayPal's form is quick, but it doesn't force you to be specific. Fill in the optional parts, because a vague invoice is the one that sits unpaid.",
      },
      {
        type: "ul",
        items: [
          "A specific due date, not just 'due on receipt' (see our guide to invoice payment terms).",
          "Line items with real descriptions, such as 'Replace kitchen faucet, 3 hrs at $85', instead of 'Plumbing'.",
          "Your legal or business name, so the client recognizes who is billing them.",
          "Notes with your late-fee policy or deposit terms, if you have them.",
          "A job reference or PO number if the client's accounts payable team asks for one.",
        ],
      },
      { type: "h2", text: "Example: a plumber's PayPal invoice" },
      {
        type: "p",
        text: "Here is what a finished invoice might contain before you press Send. The total is the amount the client sees; the fee comes out of your side after they pay.",
      },
      {
        type: "table",
        head: ["Item", "Qty", "Rate", "Amount"],
        rows: [
          ["Labor: replace kitchen faucet", "3 hrs", "$85.00", "$255.00"],
          ["Faucet (customer-approved model)", "1", "$119.00", "$119.00"],
          ["Supply lines, plumber's putty, disposal", "1", "$26.00", "$26.00"],
          ["Total due by Dec 7, 2026", "", "", "$400.00"],
        ],
      },
      {
        type: "p",
        text: "If the client pays by debit card, PayPal's 2.99% + $0.49 comes to $12.45 and you keep $387.55. If they pay with their PayPal balance, 3.49% + $0.49 comes to $14.45 and you keep $385.55. Some people add a card-fee line to cover this, but check local rules and tell the client before the job, not after.",
      },
      { type: "h2", text: "Can you accept partial payments or deposits?" },
      {
        type: "p",
        text: "Yes. When you create the invoice, tick Allow partial payment under the payment options, and you can set a minimum amount for each payment. The invoice shows as Partially Paid until the full amount arrives. If a customer pays you in cash or by check, you can record that offline payment on the invoice's details page, including a deposit.",
      },
      { type: "h2", text: "How do you send a reminder or cancel a PayPal invoice?" },
      {
        type: "ul",
        items: [
          "Reminder: find the unpaid invoice in your list and choose Remind (on desktop it is in the three-dot menu; on mobile, use the invoice's details page). PayPal's help says you can send up to two manual reminders per invoice in 24 hours.",
          "Cancel: on desktop, open the invoice and choose Cancel invoice. Once cancelled, the customer can no longer pay it and is notified by email.",
        ],
      },
      {
        type: "template",
        label: "Message to send with your PayPal invoice",
        text: "Hi [Name], thanks again for choosing [Your Business]. I've just sent invoice [INV-0042] for [$400] through PayPal, due [Dec 7]. You can pay with PayPal or a card from the link in the email, and you don't need a PayPal account. If it doesn't show up, check your spam folder and let me know. Thank you!",
      },
      { type: "h2", text: "How can you get a PayPal invoice paid faster?" },
      {
        type: "ul",
        items: [
          "Send it the same day as the work, while the job is fresh in the client's mind.",
          "Text the client right after sending, so they know to look for the email and check spam.",
          "Keep the due date short and clear: 7 to 14 days works for most small jobs.",
          "Use a reminder two or three days before the due date rather than waiting until it is late.",
          "Keep the same email address on every invoice so your messages never look like a stranger's.",
          "For larger jobs, invoice a deposit first, then the balance when the work is finished.",
        ],
      },
      { type: "h2", text: "When is PayPal not the best way to invoice?" },
      {
        type: "p",
        text: "PayPal is convenient when your client wants to pay by card, but it isn't ideal for everyone.",
      },
      {
        type: "table",
        head: ["Situation", "What works better"],
        rows: [
          ["Client prefers Zelle or Venmo and won't pay a card fee", "Send your own invoice with your Zelle or Venmo details in the payment instructions"],
          ["You want to see when the client opened the invoice", "An invoice app that shows a viewed status"],
          ["You need estimates the client can approve first", "Estimate software that converts to an invoice"],
          ["Your clients love paying by card and you want it fast", "PayPal invoicing is a good fit"],
        ],
      },
      { type: "h2", text: "How Invoiceflint fits alongside PayPal" },
      {
        type: "p",
        text: "Invoiceflint doesn't process payments, so it never takes a fee. You can create the invoice on your phone, add your PayPal email or any other payment instructions in the notes, and send it by link, email, WhatsApp or PDF. You get a notification when the client opens it, and when the money arrives you mark it paid. Clients view it in a browser without installing anything. Invoiceflint is free to download; sending requires Pro, which starts with a free trial.",
      },
    ],
  },
  {
    slug: "invoice-vs-purchase-order",
    title: "Invoice vs. Purchase Order: What's the Difference?",
    description:
      "An invoice asks for payment; a purchase order authorizes a purchase. See who sends each, when, what goes on them, and how a PO number gets you paid.",
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    related: ["invoice-vs-bill", "estimate-vs-invoice", "invoice-vs-receipt", "invoice-vs-statement"],
    trades: ["contractors", "caterers", "movers"],
    body: [
      {
        type: "p",
        text: "An invoice is a request for payment that the seller sends after delivering goods or services. A purchase order (PO) is the opposite end of the deal: the buyer sends it before the work starts, to authorize a purchase at agreed quantities and prices.",
      },
      {
        type: "p",
        text: "If you run a service business, you will mostly send invoices and occasionally receive POs from bigger clients. Below is how the two documents fit together, where statements and quotes fit in, and how to handle a client who says, \"Put our PO number on the invoice.\"",
      },
      { type: "h2", text: "What is the difference between an invoice and a purchase order?" },
      {
        type: "table",
        head: ["", "Purchase order", "Invoice"],
        rows: [
          ["Who creates it", "The buyer (your client)", "The seller (you)"],
          ["When", "Before the work or delivery", "After the work or delivery (or at an agreed milestone)"],
          ["Purpose", "Authorizes a purchase and sets price, quantity, and terms", "Requests payment for what was delivered"],
          ["Key identifier", "PO number, issued by the buyer", "Invoice number, issued by you"],
          ["Who it helps", "The buyer's budget and approvals", "Your cash flow and the buyer's accounts payable team"],
          ["Binding?", "Typically becomes a binding agreement once the seller accepts it", "A legal request for the amount owed under the agreement"],
        ],
      },
      { type: "h2", text: "How do a quote, a purchase order, and an invoice work together?" },
      {
        type: "p",
        text: "On a larger job the documents usually arrive in this order. You may not see every step on small jobs, but this is the sequence a bigger client's accounting team expects.",
      },
      {
        type: "ol",
        items: [
          "You send an estimate or quote with the scope and price.",
          "The client approves it and sends a purchase order with a PO number that matches what you quoted.",
          "You do the work or deliver the goods.",
          "You send an invoice that shows the PO number, the line items, and the total.",
          "The client's accounts payable team matches your invoice against the PO and pays it.",
          "You send a receipt or mark the invoice paid.",
        ],
      },
      {
        type: "p",
        text: "That matching step is why POs matter to you. Many companies will not pay an invoice that lacks a valid PO number, even when the work was done and approved. The invoice sits in a queue until someone asks you to resend it.",
      },
      { type: "h2", text: "Do I need a purchase order to send an invoice?" },
      {
        type: "p",
        text: "No. Homeowners and small clients rarely issue POs, and you can invoice them directly. You only need one when the client's policy requires it, which is common with property managers, schools, government agencies, and larger companies. If you are not sure, ask a new business client before you start: \"Do you need a PO number on the invoice?\"",
      },
      { type: "h2", text: "What should I put on an invoice for a purchase order?" },
      {
        type: "ul",
        items: [
          "The client's PO number, near the top so it is easy to find, and again in the notes if your layout allows.",
          "Line items that match the PO: same descriptions, quantities, and prices where possible.",
          "Your own invoice number and the invoice date.",
          "The total, any tax, and the payment terms and due date.",
          "Your business name, address, and payment instructions.",
        ],
      },
      {
        type: "tip",
        text: "If your final price differs from the PO, ask the client for a revised PO or a written change order before invoicing. An invoice that does not match the PO is the most common reason business invoices get held.",
      },
      { type: "h3", text: "Example: invoice that references a PO" },
      {
        type: "table",
        head: ["Item", "Qty", "Rate", "Amount"],
        rows: [
          ["Install 4 exterior light fixtures (PO 48213)", "4", "$85.00", "$340.00"],
          ["Light fixtures (materials)", "4", "$62.00", "$248.00"],
          ["Disposal of old fixtures", "1", "$35.00", "$35.00"],
          ["Subtotal", "", "", "$623.00"],
          ["Sales tax on materials (example rate 7%)", "", "", "$17.36"],
          ["Total due, net 30", "", "", "$640.36"],
        ],
      },
      { type: "h2", text: "What about statements and bills?" },
      {
        type: "p",
        text: "A statement of account is a summary, not a request for one specific payment. It lists a client's invoices, payments, and credits over a period and shows the balance due. Sellers send them to repeat clients who have several open invoices. An invoice is a single, numbered request for payment. For the difference between an invoice and a bill, which is mostly a matter of which side of the deal you sit on, see our guide on invoices vs. bills.",
      },
      {
        type: "table",
        head: ["Document", "Sent by", "Use it when"],
        rows: [
          ["Estimate or quote", "Seller", "You are pricing the job before it starts"],
          ["Purchase order", "Buyer", "The client wants to authorize and track the spend"],
          ["Invoice", "Seller", "The work is done or a milestone is reached"],
          ["Statement", "Seller", "A repeat client has several open invoices"],
          ["Receipt", "Seller", "Payment has arrived and the client wants proof"],
        ],
      },
      { type: "h2", text: "Is a purchase order the same as an estimate?" },
      {
        type: "p",
        text: "No, and mixing them up causes confusion. An [estimate or quote](/guides/estimate-vs-invoice) comes from you and says what you propose to charge. A purchase order comes from the client and says what they have agreed to buy. If the PO total is lower than your estimate, the two sides have not actually agreed yet. Sort out the difference in writing before you start work, not after you send the invoice.",
      },
      { type: "h2", text: "Common mistakes when invoicing against a PO" },
      {
        type: "ul",
        items: [
          "Leaving the PO number off the invoice, so accounts payable cannot match it.",
          "Invoicing more than the PO covers without a revised PO or change order.",
          "Sending one invoice for several POs. Send one invoice per PO unless the client asks otherwise.",
          "Reusing an old PO number for new work. Each job should have its own PO.",
          "Sending the invoice to the person who ordered the work instead of the accounts payable address the client gave you.",
        ],
      },
      {
        type: "p",
        text: "Keep a copy of each PO with the job. If a payment is ever disputed, the PO, your approved estimate, and your invoice together show exactly what both sides agreed to and when.",
      },
      { type: "h2", text: "Message to send a client who needs a PO" },
      {
        type: "template",
        label: "Email or message",
        text: "Hi [Name], thanks for approving the estimate. Before I start, could you send over a purchase order and let me know the PO number? I'll include it on the invoice so your accounts team can pay it without delay. Estimated total: [amount]. Thanks!",
      },
      { type: "h2", text: "How Invoiceflint handles this" },
      {
        type: "p",
        text: "Invoiceflint covers the seller's side of the paperwork. You can send the estimate, let the client accept it online, and convert it to an invoice in one tap so the line items and totals carry over. Add the client's PO number in the invoice notes or in a line item description so it travels with the invoice. You send it by link, email, WhatsApp, or PDF, get a notification when the client opens it, and mark it paid when the money arrives. Invoiceflint doesn't create purchase orders, since those come from your client. It is free to download; sending requires Pro, which starts with a free trial.",
      },
    ],
  },
  {
    slug: "invoice-vs-statement",
    title: "Invoice vs. Statement: What's the Difference?",
    description:
      "An invoice requests payment for one job; a statement summarizes a client's account over time. See when to send each, with an example and a message to copy.",
    datePublished: "2026-12-02",
    dateModified: "2026-12-28",
    related: ["invoice-vs-purchase-order", "how-to-follow-up-on-unpaid-invoice", "invoice-vs-receipt"],
    trades: ["cleaners", "landscapers", "contractors"],
    body: [
      {
        type: "p",
        text: "An invoice asks a client to pay for one specific job or delivery, and it has its own number and due date. A statement of account is a summary of everything between you and a client over a period: invoices sent, payments received, credits, and the balance still owed.",
      },
      {
        type: "p",
        text: "Most small businesses need both. You send an invoice when the work is done, and you send a statement when a repeat client has several invoices open and needs a clear picture of what they owe. Here is how they differ and when each one gets you paid sooner.",
      },
      { type: "h2", text: "What is the difference between an invoice and a statement?" },
      {
        type: "table",
        head: ["", "Invoice", "Statement of account"],
        rows: [
          ["What it covers", "One job, delivery, or milestone", "A whole period: all invoices, payments, and credits"],
          ["Purpose", "Requests payment for the work", "Shows the running balance and reminds the client what is outstanding"],
          ["When you send it", "Right after the work is done", "Monthly, or whenever a client has several open invoices"],
          ["Has its own number?", "Yes, a unique invoice number", "No. It lists the invoice numbers it summarizes"],
          ["Creates a new amount owed?", "Yes", "No. It reports amounts already billed"],
          ["Typical recipient", "Any client", "Repeat clients with several invoices"],
        ],
      },
      { type: "h2", text: "When should you send a statement instead of an invoice?" },
      {
        type: "p",
        text: "Never instead. A statement can't replace an invoice, because it doesn't bill for new work. It is a follow-up and reconciliation tool. Send one in these situations:",
      },
      {
        type: "ul",
        items: [
          "A repeat client has two or more unpaid invoices and may have lost track of them.",
          "You bill the same client every week or month, such as lawn care or cleaning, and they like one monthly summary.",
          "The client's accounting team asks for a statement to reconcile payments before they pay.",
          "Some payments were partial and you want to show what has been applied and what remains.",
          "You are about to send a firm overdue notice and want to show every open invoice in one place.",
        ],
      },
      { type: "h2", text: "What goes on a statement of account?" },
      {
        type: "ul",
        items: [
          "Your business name and contact details, and the client's name.",
          "The statement date and the period it covers.",
          "Each invoice: number, date, due date, and amount.",
          "Each payment or credit received, with its date.",
          "The total balance due, and how much of it is overdue.",
          "Payment instructions and a contact for questions.",
        ],
      },
      { type: "h3", text: "Example: a monthly statement for a repeat client" },
      {
        type: "table",
        head: ["Date", "Description", "Charges", "Payments", "Balance"],
        rows: [
          ["Nov 1", "Invoice 0101: weekly lawn care, October", "$320.00", "", "$320.00"],
          ["Nov 9", "Payment received (thank you)", "", "$320.00", "$0.00"],
          ["Nov 15", "Invoice 0108: fall cleanup", "$275.00", "", "$275.00"],
          ["Nov 22", "Invoice 0112: mulch and delivery", "$180.00", "", "$455.00"],
          ["Nov 30", "Partial payment on 0108", "", "$100.00", "$355.00"],
          ["", "Balance due (Invoice 0108: $175.00 overdue, 0112: $180.00)", "", "", "$355.00"],
        ],
      },
      {
        type: "p",
        text: "The client can see at a glance that $355.00 is outstanding, which invoices make it up, and that their $100 partial payment was credited. That clarity is often what gets a stalled payment moving.",
      },
      { type: "h2", text: "Does a statement replace an invoice for tax or record-keeping?" },
      {
        type: "p",
        text: "No. Each sale should have its own invoice, because that is the document that records what was sold, when, and for how much. A statement is a convenience summary of those invoices. Keep both: the invoices as your sales records, and statements as a handy reconciliation trail. Rules on what an invoice must contain vary by country and state, so check with your accountant or tax authority for your situation.",
      },
      { type: "h2", text: "How is a statement different from a receipt or a reminder?" },
      {
        type: "table",
        head: ["Document", "Question it answers"],
        rows: [
          ["Invoice", "What do you owe me for this job?"],
          ["Statement", "What is your total balance with me right now?"],
          ["Receipt", "Did you receive my payment?"],
          ["Payment reminder", "Have you forgotten about invoice #X?"],
        ],
      },
      {
        type: "p",
        text: "A reminder points at a single invoice. A statement shows the whole account. If a client has only one overdue invoice, a reminder is enough. With several open invoices, a statement is clearer than three separate nudges.",
      },
      { type: "h2", text: "What should you say when you send a statement?" },
      {
        type: "template",
        label: "Email or message",
        text: "Hi [Name], here is your account statement through [Nov 30]. The current balance is [$355.00], of which [$175.00] is past due. The invoices are listed with their numbers so you can match them to your records. Let me know if anything looks off — otherwise, payment details are at the bottom. Thank you!",
      },
      { type: "h2", text: "How to keep statements accurate" },
      {
        type: "ol",
        items: [
          "Give every invoice a unique, sequential number so each line on the statement is easy to find.",
          "Record every payment on the day it arrives, including partial payments.",
          "Mark invoices paid as soon as the money lands, so the balance is always current.",
          "Send the statement on a fixed day each month so clients expect it.",
          "Fix errors with a credit entry instead of rewriting an old invoice.",
        ],
      },
      { type: "h2", text: "How often should you send a statement?" },
      {
        type: "p",
        text: "Monthly is the common rhythm for clients you bill regularly, because it matches how most businesses close their books. Send it a few days before month end so the client can schedule payment, or right after, so the period is complete. For a client with one overdue invoice, skip the statement and send a reminder instead. For a client with three or more open invoices, send one as soon as the oldest becomes overdue.",
      },
      { type: "h2", text: "Should you send an invoice, a reminder, or a statement?" },
      {
        type: "table",
        head: ["Your situation", "Send this", "Why"],
        rows: [
          ["The job just finished", "Invoice", "Nothing has been billed yet, so the client needs a numbered request for payment."],
          ["One invoice is a few days late", "Payment reminder", "A short nudge about one invoice is enough."],
          ["Two or more invoices are open", "Statement", "One page shows every open invoice and the total, so nothing gets missed."],
          ["The client paid part of a bill", "Statement", "It shows the payment applied and the remaining balance."],
          ["The client says they paid", "Receipt, or a statement showing the payment", "It confirms the money arrived and the balance is zero."],
          ["You need to charge a late fee or add new work", "New invoice", "New charges always get their own invoice and number."],
        ],
      },
      { type: "h2", text: "What if the client disagrees with the statement?" },
      {
        type: "p",
        text: "Start with the invoice numbers. Ask the client to compare each listed invoice with the ones they have, and check whether a payment was made to a different invoice or never recorded on your side. Most disputes come down to a missing payment, a duplicate invoice, or a client who never received one of the invoices. If an invoice was never received, resend it and give a fresh due date in your message.",
      },
      {
        type: "p",
        text: "If you find a mistake on your side, correct it with a credit entry and send an updated statement, rather than editing the original invoice. That keeps your records consistent with what the client already has.",
      },
      { type: "h2", text: "Common mistakes with statements" },
      {
        type: "ul",
        items: [
          "Sending a statement for a job you never invoiced. Invoice first, so the client has a numbered bill to approve.",
          "Forgetting to apply a partial payment, which makes the balance wrong and starts an argument.",
          "Listing invoices without their numbers, so the client can't match them to their own records.",
          "Mixing up due dates. Show the due date for each invoice so overdue amounts are obvious.",
          "Adding new charges on a statement. Late fees and new work belong on an invoice of their own.",
        ],
      },
      {
        type: "tip",
        text: "Treat the statement as a friendly, factual summary. Clients pay faster when it reads as 'here is where we stand' than when it reads as a demand.",
      },
      { type: "h2", text: "How Invoiceflint handles invoices and statements" },
      {
        type: "p",
        text: "In Invoiceflint, each job gets its own invoice, sent by link, email, WhatsApp, or PDF. You see a notification when the client opens it, and you mark it paid when the money arrives. The app keeps a client list with each client's balance, so you can see who owes what, and Pro lets you export client statements as CSV or PDF to share or send to your accountant. Invoiceflint is free to download; sending requires Pro, which starts with a free trial.",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
