# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s): Deepseek
- What I asked for: To answer the questions given
- What I kept, changed or rejected, and why: I kept the imformation given, change the sentence into simpler and understandable one so that people can understand without any problem
- One thing the AI got wrong and how I fixed it: None

## Week 3
- Tools used: Gemini
- What I asked: Asked for guidance on structuring the `AbortController` cleanup in `useEffect`, merging duplicate items in the lifted `cart` state, and validating the `pickupTime` input in `CheckoutForm`.
- What I kept or changed: Kept the `reduce` logic for deriving `cartCount` and `total`, as well as the `validate()` helper structure. Adjusted the `App.jsx` vendor rendering and menu props to match my existing Week 2 component props and matric number IDs.
- One thing the AI got wrong: Initially assumed specific prop names (`vendor` vs `items`) for my Week 2 `MenuList` component without seeing my Week 2 code, so I had to align the prop names manually.

## Week 4
- Tools used: Gemini
- What I asked: Asked for a step-by-step explanation of how to refactor Week 3 state into `useLocalStorage`, `useVendors`, and `CartProvider`, plus how to wire React Router v8 routes and `useSearchParams` for my Digit 1 category filter.
- What I kept or changed: Kept the custom hooks structure (`useLocalStorage`, `useVendors`, `useCart`) and the route table in `App.jsx`. Integrated `useSearchParams` into `MenuList.jsx` so `?cat=` updates when filtering categories.
- One thing the AI got wrong: Initially needed to ensure `CartPage.jsx` was moved from `src/components/` to `src/pages/` so the import paths to `CartItem` and `CheckoutForm` pointed to `../components/`.