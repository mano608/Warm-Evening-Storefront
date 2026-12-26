# Warm Evening: Brand and Promotion Storefront

**Light one. Stay a while.**

Assignment 3 of 3, Innovation and Entrepreneurship, Section C-10. Submitted to Professor Ali Masood.
Group: Tuba Arooj, Rohma Asawar, Qurat-ul-Ain Javed, Mahnoor Zulfikar.

- Live website: https://mano608.github.io/Warm-Evening-Storefront/
- Demo video: https://drive.google.com/file/d/18uzNu9K9q6oIRBI51Gtp3LHeLt-ubGJe/view?usp=sharing

## The brand

| | |
|---|---|
| Name | Warm Evening. Each candle is one evening in one Pakistani city |
| Product | Scented candles and home fragrance |
| Logo | A flame in an arched window (`logo.svg`) |
| Slogan | Light one. Stay a while. |
| Target customer | University students and young professionals, 18 to 30, in Pakistan's big cities, who want a calm evening at home or a thoughtful gift that does not cost too much |

## What the store does

| Requirement | Where to find it |
|---|---|
| At least 8 products | 12 products under "All products", with filters |
| Cross-selling | "Goes well with it" in each product window and "Goes well with your cart" in the cart |
| Upselling | A bigger or fuller version in the product window, and an upgrade button in the cart |
| Flash-sale countdown | Green band on the store page. 20% off three products until midnight |
| Coupon code | `GLOW10` for 10% off. `WELCOME15` for 15% off the first order, after email sign-up |
| Free-shipping progress bar | Top of the cart. Shipping is Rs. 250, and free from a Rs. 5,000 subtotal |
| Loyalty points | 5 points for every Rs. 100 spent on products. 1 point = Rs. 1 off. 100 points for signing up |
| Email sign-up | "Join the list" on the store page, with an email check |

## What the marketer page does

| Requirement | Where to find it |
|---|---|
| Four customer personas | Geographic, demographic, psychographic and behavioural cards. Choosing one changes the store's featured products |
| Six promotion tools | Advertising (ATL), Personal Selling (BTL), Sales Promotion (BTL), Direct Marketing (BTL), Public Relations (ATL), Branding (ATL). Plan, month and budget can be edited |
| Market share calculator | Company's total sales ÷ industry's total sales × 100, with a bar chart |
| Three partner brands | GIVE & GET, FocusMate and Roll No. 7 Chai, with the reason each one does not compete |

Public Relations and Branding are marked above-the-line based on our reading of the ATL definition: press coverage and brand awareness both aim at a broad audience. The reason is shown on each card.

## How the total is worked out

1. The flash sale price is used while the countdown is running.
2. The coupon is taken off the subtotal. One coupon can be used per order.
3. Loyalty points are taken off next, if the customer turns them on.
4. Shipping is added unless the subtotal before the coupon is Rs. 5,000 or more.

## Run it

Open `index.html` in a browser, or use the live link. There is nothing to install.

To see the flash sale end without waiting for midnight, open Marketer page, then Flash sale control, then "Run for 1 minute".

## Files

- `index.html`: page structure
- `style.css`: design and phone layout
- `script.js`: products, cart, offers and marketer tools
- `logo.svg`: brand logo
- `*.jpg`: product pictures, named after each product, plus `hero.jpg` and `story.jpg`. See "Picture credits"

Built with HTML, CSS and JavaScript only. Fonts come from Google Fonts. The cart, points and plans are saved in the visitor's own browser with localStorage.

## Picture credits

The pictures are 3D renders made for this project in [Blender](https://www.blender.org/). They are not photographs, and the products are not real. The jars, labels, gift box, lantern, diffuser, candle holder, tealights and matches are our own models. Surface textures are from [Poly Haven](https://polyhaven.com/license) (CC0).

The props are 3D models by other artists on Sketchfab, used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We resized them, and recoloured some. The same list is at the bottom of the website.

| Model | Artist | Used in |
|---|---|---|
| [Star Jasmine](https://sketchfab.com/3d-models/73579baad5224296b17ce522e43d6ebc) | ffish.asia / floraZia.com | jasmine, gift box, scissors, top and story pictures |
| [Plumeria rubra](https://sketchfab.com/3d-models/f23b8272cc874b5dae83bfc94dfb935c) | zoufuxian | jasmine |
| [Tangerine](https://sketchfab.com/3d-models/e5015b222a6949478d68bd6b38fc6ee0) | andree | kinnow, top and story pictures |
| [Tangerine - Peeled](https://sketchfab.com/3d-models/7ef1158b735841f4a3f3ecf43aa87c97) | James West | kinnow and top pictures |
| [Mandarin Scan](https://sketchfab.com/3d-models/63e3afa5aaf84935bb9245d94bb79c7d) | Franco Pizzani | kinnow |
| [Lemon Leaf](https://sketchfab.com/3d-models/0ecdce2705c649638c7d4d791899e1bd) | YouniqueĪdeaStudio | kinnow, lantern, candle holder, top and story pictures |
| [Pink Rose](https://sketchfab.com/3d-models/0223e8e9df034fb7a0234e957051ff97) | Lassi Kaukonen | diffuser, candle holder |
| [Red rose](https://sketchfab.com/3d-models/74520e87c3ed46898668c83356dd9cfa) | Lassi Kaukonen | gift box |
| [Dried Yellow Rose](https://sketchfab.com/3d-models/829c589920cd4991bd563f383956ec4a) | Erik | lantern, tealights, potpourri |
| [Sea shell](https://sketchfab.com/3d-models/742a5f4a7bc84abe8d0c645cdb411cc8) | blenderboom | sea, top and story pictures |
| [Murex Shell](https://sketchfab.com/3d-models/fc5a13eb995044d6bfb7eb2a628cede7) | Loïc Norgeot | sea |
| [Fern](https://sketchfab.com/3d-models/38531afd86434987b1a0bf5968fe001f) | evolveduk | rain, top and story pictures |
| [Granite stone brown 02](https://sketchfab.com/3d-models/585b09b796e745be960f80fdb6bcd4a0) | 3dhdscan | rain and story pictures |
| [Old Book](https://sketchfab.com/3d-models/f635e9f788854a53ba2b3df034a27d0f) | g.saintecatherine | candle holder |
| [Tailor's Scissors](https://sketchfab.com/3d-models/2318ed5e22a2420a9ddaa914333f8fbf) | shuvalov.di | scissors |

## Limits

This is a demo. No payment is taken, nothing is delivered and no email is sent. Budgets, sales figures and personas are samples. Partnerships are planned ideas, not signed agreements.
