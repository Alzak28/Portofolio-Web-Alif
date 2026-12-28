---
title: Dapur Bucyn
summary: Browse homemade cookies, meals, and gift boxes, then start a WhatsApp order with the product name, price, and link already filled in.
challenge: "A customer who finds a product in the catalog still needs to tell the kitchen exactly what to order."
decision: "I gave each product a shareable URL and used its data to prepare an editable WhatsApp message."
outcome: "The draft includes the item, price and link. Customers still have to type their flavor choice."
year: "2026"
role: Frontend developer
stack: [React, React Router, Tailwind CSS, Vite]
order: 2
screenshot: "/dapur-bucyn-home.webp"
screenshotAlt: "Dapur Bucyn homepage with a rice bowl and buttons to browse products or order via WhatsApp."
screenshotAspect: "16/9"
links:
  live: "https://catalog-dapur-bucyn.vercel.app/"
---

## Finding a product by ingredient

Someone looking for cheese cookies might remember the ingredient but forget the name. Try searching for **gouda** in the [cookie catalog](https://catalog-dapur-bucyn.vercel.app/products?category=cookies). The search finds Kastengel Renyah because it checks both the product name and its description.

I kept the nine products in a JavaScript file. React filters the list and sorts it by price or name in the browser. Searches need no extra network requests. The trade-off is that updating a price or marking an item as sold out requires a new deployment.

## Sharing a category or a single item

I used React Router to give each category a shareable URL. Opening `/products?category=cookies` shows the cookie selection, while search terms and sort order stay local to the current view.

Each product also has its own address. I configured Vercel to serve the app when someone opens a product link directly from a chat. React Router then reads the product slug and loads the matching entry.

## From the product page to WhatsApp

On the [Choco Chip Butter Cookies page](https://catalog-dapur-bucyn.vercel.app/products/choco-chip-butter-cookies), customers can compare photos, check the pack size, and choose between Original and Double Choco.

<a href="/dapur-bucyn-cookies.webp" aria-label="View the full-size Choco Chip Butter Cookies screenshot"><img src="/dapur-bucyn-cookies.webp" width="1120" height="844" loading="lazy" alt="Choco Chip Butter Cookies listed at Rp95.000 with two flavor options and the Pesan via WhatsApp button." /></a>

**Pesan via WhatsApp** opens a draft in Indonesian with the product name, its price in rupiah, and a link back to the page. The customer can edit the request before sending it, and the kitchen confirms availability in the chat.

One detail I’d change is how the draft handles flavors. The page remembers the selection, but the message currently leaves it out. I’d include the chosen flavor so a customer who picked Double Choco doesn’t have to type it again.
