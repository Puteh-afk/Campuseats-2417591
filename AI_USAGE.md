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

## Week 5
- Tools used: Gemini
- What I asked: Asked for help setting up Firebase Authentication (`firebase.js`, `AuthProvider`, `useAuth`, `LoginPage`, `RegisterPage`, and `ProtectedRoute`), updating `MenuList.jsx` for my Digit 1 persistent category preference, and troubleshooting a Vite import error.
- What I kept or changed: Kept the `AuthProvider` context setup, friendly error messages in `authErrors.js`, `ProtectedRoute` redirect flow, and `ce-category-<uid>` `localStorage` persistence in `MenuList.jsx`, adjusting the files to fit my existing Week 4 codebase.
- One thing the AI got wrong: I ran into a Vite 500 import error because `AuthProvider.jsx` wasn't in `src/context/` yet, so I had to create and save it in the right folder manually.

## Week 6
- Tool(s): Claude
- What I asked for: Step-by-step help with the Week 6 Firestore lab: services layer, live onSnapshot reads, saving and tracking orders, change/cancel order, and my Digit 1 category filter using a Firestore where() query.
- What I kept or changed: Kept the services and hooks structure. Adjusted it to my code (lowercase useauth.js, my existing MenuList, my Week 5 saved-category code) and added .env to .gitignore.
- One thing the AI got wrong: It told me to "add" a new import in orders.js, which created a duplicate import and a Vite error. I deleted the old import line and kept one.

## Week 7
- Tool(s): Claude
- What I asked for: Step-by-step help with the Week 7 lab: user profiles and roles (student, vendor, admin), a role-based route guard, vendor application with admin approval, a vendor dashboard with live orders and a menu manager, Firestore Security Rules, and testing the rules in the Rules Playground. For my Digit 1 feature, I asked how vendors can set each item's category from the dashboard.
- What I kept or changed: Kept the structure (users.js, useSubscription, RoleRoute, dashboard components) and the completed rules for orders. Adapted them to my code: lowercase useauth.js, my existing MenuList and category filter, and the Week 6 services. I turned the category field in MenuManager into a dropdown that also lets the vendor change an existing item's category. I added vendorOwnerUid to the items built in MenuList so orders reach the vendor.
- One thing the AI got wrong: It sent me to the "Develop & Test" button for the Rules Playground, but that only opens the Emulator Suite dialog. I found the real Rules Playground by scrolling the Rules page. It also first missed that my MenuList builds its own items for the category filter, so orders had no vendorOwnerUid and nothing showed on the vendor dashboard until I added the field there.