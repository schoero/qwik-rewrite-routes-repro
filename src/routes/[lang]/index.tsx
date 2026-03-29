import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";

export default component$(() => {
  return (
    <main>
      <h1>Dynamic [lang] Root Route</h1>
      <p>This page exists only to test root localization via a dynamic segment.</p>
      <p>
        <a href="/">Back to home</a>
      </p>
    </main>
  );
});

export const head: DocumentHead = {
  title: "Dynamic [lang] Root Route",
};
