# @n6k.io/runtime

Browser app shell for n6k apps. An app's `root.tsx` is:

```tsx
export { Root as default } from "@n6k.io/runtime";
```

`Root` builds the DuckDB engine and providers (see `src/root.tsx`). `ServerPage` renders `.py` pages over the page socket's RPC.

## Why a separate package

`@n6k.io/ui` (components) and `@n6k.io/db` (engine) don't depend on each other. This package is where they meet, along with the server socket and the bundle from `@n6k.io/build`. Keeping it separate means ui doesn't need the engine and db doesn't need React.
