import type { DocumentHead } from "@qwik.dev/router";
import { component$ } from "@qwik.dev/core";

export default component$(() => {
  return (
    <main>
      <h1>Rewrite Routes Repro</h1>

      <h2>Base Routes</h2>
      <ul>
        <li>
          <a href="/">/</a>
        </li>
        <li>
          <a href="/contact">/contact</a>
        </li>
      </ul>

      <h2>English Routes</h2>
      <ul>
        <li>
          <a href="/en">/en</a>
        </li>
        <li>
          <a href="/en/contact">/en/contact</a>
        </li>
      </ul>

      <h2>German Routes</h2>
      <ul>
        <li>
          <a href="/de">/de</a>
        </li>
        <li>
          <a href="/de/kontakt">/de/kontakt</a>
        </li>
      </ul>
    </main>
  );
});

export const head: DocumentHead = {
  title: "Rewrite Routes Repro",
  meta: [
    {
      name: "description",
      content: "Simple navigation for rewriteRoutes reproduction",
    },
  ],
};
