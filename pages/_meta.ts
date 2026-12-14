export default {
  // The docs home at /docs presents every product: hidden from the sidebar and
  // shown full width.
  "index": {
    title: "Home",
    display: "hidden",
    theme: {
      sidebar: false,
      layout: "full",
    },
  },
  // One folder per product, each with its own sidebar. Their navbar links are
  // hidden in globals.css; the product switcher in the logo replaces them.
  "database": {
    title: "Memgraph Database",
    type: "page",
  },
  "memgraph-zero": {
    title: "Memgraph Zero",
    type: "page",
  },
  "memgraph-lore": {
    title: "Memgraph Lore",
    type: "page",
  },
}
