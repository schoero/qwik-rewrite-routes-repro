import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";

export default component$(() => {
  return (
    <main>
      <h1>Contact Page</h1>
      <p>This is the contact route.</p>
      <p>
        <a href="/">Back to navigation</a>
      </p>
    </main>
  );
});

export const head: DocumentHead = {
  title: "Contact",
};