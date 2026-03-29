import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";

export default component$(() => {
  return (
    <main>
      <h1>Catch-all [...lang] Root Route</h1>
      <p>This route is used as a root-path localization workaround.</p>
      <p>It can match one or more path segments.</p>
      <p>
        <a href="/">Back to home</a>
      </p>
    </main>
  );
});

export const head: DocumentHead = {
  title: "Catch-all [...lang] Root Route",
};
