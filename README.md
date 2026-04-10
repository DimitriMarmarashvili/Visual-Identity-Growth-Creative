# Marmasan Website 2.0

Static premium portfolio and service-planner website for poster, banner, and promo design work.

The current version includes:

- Short editorial homepage
- Real poster and banner samples
- Service planner styled like a premium pricing/configurator panel
- Local-saving brief form
- Downloadable brief and invoice-request text exports

## Project Structure

```text
.
|-- index.html
|-- README.md
|-- content/
|   `-- site-content.js
`-- assets/
    |-- css/
    |   `-- main.css
    |-- js/
    |   `-- app.js
    |-- icons/
    |   `-- favicon.svg
    `-- images/
        `-- portfolio/
            |-- banners/
            `-- posters/
```

## Main Editing File

Use `content/site-content.js` for:

- homepage copy
- image track paths
- service planner package/service/hours/billing settings
- invoice template details used for export files
- contact links

## Service Planner

The planner is fully static and browser-side only.

It:

- saves selections to `localStorage`
- lets a client shape package / service / hours / billing
- stores project details typed into the form
- exports `marmasan-project-brief.txt`
- exports `marmasan-invoice-request.txt`

No backend is used.

## Source Knowledge Used

The invoice export logic was customized from:

- `freelance_invoice_template.docx`

The main retained data used from that template:

- sender identity
- Georgia / Tbilisi business location
- contact email and phone
- monthly retainer reference of `$500`
- included scope note for up to 50 poster or banner visuals
- 50% upfront / 50% before final delivery payment terms

The PDF was used as package-direction input for the planner-style interface, but its text was not cleanly machine-readable in this environment, so the configurator structure was aligned to your existing service offering rather than quoting unreadable PDF text directly.

## Replacing Links

In `content/site-content.js`, update:

- `contact.behance.href`
- `contact.actions[*].href`

## Replacing Planner Details

In `content/site-content.js`, update:

- `planner.packages`
- `planner.services`
- `planner.hours`
- `planner.billingCycles`
- `planner.pricing`
- `planner.invoiceTemplate`

## Local Preview

Open `index.html` directly, or run a simple local server.

Example:

```powershell
node -e "const http=require('http');const fs=require('fs');const path=require('path');const root=process.cwd();const mime={'.html':'text/html','.css':'text/css','.js':'application/javascript','.jpg':'image/jpeg','.svg':'image/svg+xml'};http.createServer((req,res)=>{const reqPath=req.url==='/'?'index.html':req.url.split('?')[0].replace(/^\\//,'');const filePath=path.join(root,reqPath);fs.readFile(filePath,(err,data)=>{if(err){res.statusCode=404;res.end('not found');return;}res.setHeader('Content-Type',mime[path.extname(filePath)]||'text/plain');res.end(data);});}).listen(4173)"
```

Then open `http://127.0.0.1:4173/`.

## Before Publishing

- Replace placeholder contact links
- Replace Behance link
- Review planner pricing assumptions
- Test the brief and invoice-request downloads
- Test desktop and mobile layout
