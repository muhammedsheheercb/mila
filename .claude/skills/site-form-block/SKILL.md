
---
name: site-form-block
description: "The contract for any block whose form sends a message to the restaurant — contact forms, event / Christmas / party enquiries, applications. Use it whenever you create, convert, scaffold or change such a block (library or tenant working copy), and whenever a converted site or Figma design has a contact or enquiry form. Covers submitSiteForm from @foodo/blocks-runtime as the only way such a form sends (no own endpoint, fetch, file upload or mailto), the payload and server limits, the preview notice and error copy, panel help text, accessibility and the guard test. Not for newsletter sign-ups, bookings or search forms."
---

# Site form blocks

A form that sends a message to the restaurant goes through Olivv and nothing
else: no endpoint of its own, no `fetch()`, no automatic `mailto:`. On a
published site `submitSiteForm` from `@foodo/blocks-runtime` posts the
message to the backend, which stores it for the dashboard's **Messages** tab
and emails it to the restaurant (the owner's Project Settings → Email, else
their Olivv account email), with Reply-To set to the visitor. Spam checks
(honeypot, timing, proof of work, per-IP limits) are handled for you.
Anywhere else (Olivv's editor, this builder, any preview) nothing is sent and
the block shows a preview notice that names the email messages will go to.

`scripts/tests/site-forms.test.ts` enforces the parts a test can see; this
file is the rest. The block checklist (`.claude/skills/block-checklist`)
sends every form block here.

**Which forms this covers:** any form whose submit means "a visitor wrote to
the restaurant". Newsletter sign-ups, reservations / bookings and search are
not messages: leave them as they are and list them in the guard's
`NOT_MESSAGE_FORMS` with the reason.

---

## 1. The runtime API

```ts
submitSiteForm(
  kind: 'contact' | 'event-enquiry' | 'christmas-enquiry',
  payload: {
    email: string;                 // required: the visitor; Reply-To of the email
    name?: string;
    fields?: { key: string; label?: string; value: string }[]; // every other answer, in form order
    blockId?: string;
  },
  options?: { renderedAt?: number },
): Promise<{ ok: true } | { ok: false; error: string } | { ok: false; preview: true }>
```

- Never throws. Takes a moment (it solves a proof-of-work first): show a busy
  state.
- `{ ok: false, preview: true }`: nothing was sent because the host has no
  forms endpoint — Olivv's editor, this builder, any preview.
- `error` is a visitor-safe English sentence.

**Kind:** `contact` for contact, general and application forms;
`event-enquiry` for private events, parties and group bookings enquiries;
`christmas-enquiry` for Christmas / festive enquiries. The kind sets the
email subject and the dashboard label. A new kind is a backend change first
(`olivv-backend` `src/modules/site-messages/contract.ts`), so ask.

## 2. Import it from the namespace

`submitSiteForm` is newer than the rest of runtime v1. A named import of an
export the loaded runtime lacks fails to link and takes the whole block
down; a namespace read gives `undefined`. So, always:

```ts
import * as runtime from "@foodo/blocks-runtime";
import { useSiteConfig, useThemeTokens } from "@foodo/blocks-runtime";

// `submitSiteForm` is newer than the rest of runtime v1: read it off the
// namespace, so an older runtime gives undefined instead of failing to load.
const submitSiteForm = (runtime as Partial<typeof runtime>).submitSiteForm;
```

Never `import { submitSiteForm } from '@foodo/blocks-runtime'` (the guard
test rejects it).

## 3. The submit handler

Copy this shape. Blocks cannot share code (no imports outside the block
folder), so every form block carries its own copy.

```tsx
/** The instance id Olivv's publish wrapper stamps on the block. */
const INSTANCE_ID = /^[A-Za-z0-9_-]{1,64}$/;
const blockIdOf = (el: Element | null): string | undefined => {
  const id =
    el?.closest("[data-block-id]")?.getAttribute("data-block-id") ?? "";
  return INSTANCE_ID.test(id) ? id : undefined;
};

/** A payload field; labels are author props, so cap them at the server's 80. */
const answer = (key: string, label: string, value: string) => ({
  key,
  ...(label.trim() && { label: label.trim().slice(0, 80) }),
  value: value.trim(),
});

type TStatus = "idle" | "sending" | "success" | "error" | "preview";

// in the component
const [renderedAt] = useState(() => Date.now());
const formRef = useRef<HTMLFormElement>(null);
const [status, setStatus] = useState<TStatus>("idle");
const sending = status === "sending";

const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
  ev.preventDefault();
  if (sending) return;
  // Validate first; on failure focus the first invalid field and return.
  setStatus("sending");
  const payload = {
    email: values.email.trim(),
    name: values.name.trim() || undefined,
    fields: [
      answer("phone", props.phoneLabel, values.phone),
      answer("message", props.messageLabel, values.message),
    ],
    blockId: blockIdOf(formRef.current),
  };
  // Olivv is the only place a message goes. Off a published site (the
  // editor, the builder, a preview) nothing is sent: show the preview notice.
  const result = submitSiteForm
    ? await submitSiteForm("contact", payload, { renderedAt })
    : ({ ok: false, preview: true } as const);
  if (result.ok) {
    setStatus("success");
    setValues(EMPTY);
    return;
  }
  setStatus("preview" in result ? "preview" : "error");
};
```

Rules the snippet encodes:

- **Olivv only.** `submitSiteForm` is the form's only network call. No
  endpoint or action URL prop (`formEndpoint`, `actionUrl`, `formAction`,
  `endpoint`), no `fetch()`, no `FormData`, no file inputs (§4). An endpoint
  prop only ever mattered off Olivv, which these blocks never are; in Olivv's
  editor it posted to stale values like `/api/contact` and showed an error
  instead of the preview notice, and owners couldn't tell where messages
  go. A pushed block that still has one removes it from `schema.ts`,
  `panel.yaml` and `component.tsx` (and any `data.ts` value or `meta.yaml`
  text that mentions it): the prop is dead, and the values pages stored for
  it are then ignored (§8). The guard test rejects
  `fetch(` and `new FormData(` in `component.tsx`, and any of those prop keys
  in `schema.ts`.
- **No navigation on submit**, so no automatic `mailto:`. Never set
  `window.location` on submit (a `mailto:` opens a mail app from the
  editor). Showing the restaurant's email as a link in the contact details or
  in the error hint (§6) is fine.
- **Preview is not an error.** `{ ok: false, preview: true }`, and an older
  runtime without `submitSiteForm`, show the preview notice, never the error
  text.
- **`renderedAt`** from `useState(() => Date.now())`, always passed: the
  server rejects a submit sooner than 2 s after render, and module load time
  is wrong for a form that mounts later.
- **`blockId`** only when it matches `INSTANCE_ID`; a bad value fails the
  whole request.

## 4. The payload

- `email`: the visitor's email, trimmed. Required: a form without an email
  input can't use this API.
- `name`: trimmed; `undefined` when blank. Split first / last inputs are
  joined with a space (`maxLength={59}` on each, so the join stays ≤ 120).
- `fields`: every other answer, **in the order the form shows them**:
  - `key`: the input's `name`, camelCase, matching
    `/^[a-zA-Z][a-zA-Z0-9_-]{0,39}$/`. Never `email` or `name` in any case;
    unique (case-insensitive).
  - `label`: the label the visitor saw (the block's label prop, not the
    placeholder), cut to 80 characters (`answer()` above): a longer one fails
    the whole request. The restaurant's email and the dashboard show it. A
    label that is hard-coded today becomes a prop with that text as default.
  - `value`: a string. Numbers → `String(n)`; dates → the input's
    `YYYY-MM-DD`; a choice → the option's label; multiple choices → labels
    joined with `', '`; a checkbox → its label or `'Yes'` when checked,
    left out when not. Blank values are dropped by the server.
  - At most 30 fields.
- **No file inputs.** Messages are JSON and Olivv can't take files. A design
  with an upload field (a CV, a photo) drops it.

## 5. Server limits: mirror them on the client

| Rule        | Limit                      | Client side                                                           |
| ----------- | -------------------------- | --------------------------------------------------------------------- |
| email       | required, valid, ≤ 254     | `type="email"`, `required`, `maxLength={254}`, `autoComplete="email"` |
| name        | optional, ≤ 120            | `maxLength={120}`, `autoComplete="name"`                              |
| field value | ≤ 5000                     | `maxLength={5000}` on textareas                                       |
| field label | ≤ 80                       | labels are props; keep defaults short                                 |
| fields      | ≤ 30                       | —                                                                     |
| body        | ≤ 32 KB                    | —                                                                     |
| timing      | ≥ 2 s after render         | `renderedAt`                                                          |
| rate        | 10 / hour, 30 / day per IP | the error state covers it                                             |

Keep the block's own stricter rules (name ≥ 2, phone digits) where its
design has them.

## 6. States and copy

### Required props

Every message form declares these in `schema.ts` **and** as a `panel.yaml`
field with the same default. The guard test checks each one.

| Prop               | Default                                                                                                                            | Panel help                                                                                                       |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `submitLabel`      | the button text (e.g. `'Send message'`)                                                                                            | —                                                                                                                |
| `sendingLabel`     | `'Sending...'`                                                                                                                     | —                                                                                                                |
| `successMessage` ¹ | a thank-you line                                                                                                                   | —                                                                                                                |
| `errorMessage`     | `"Sorry, your message couldn't be sent. Please try again."`                                                                        | —                                                                                                                |
| `errorEmailHint`   | `'You can also email us at {email}.'`                                                                                              | `'{email} becomes your restaurant email. Leave empty to hide.'`                                                  |
| `previewMessage`   | `'Preview: nothing was sent. On your published site, messages are emailed to {email} and saved under Messages in your dashboard.'` | `'Shown only in the editor and previews, never on your live site. {email} becomes your Project Settings email.'` |

¹ A block whose success state is richer than one line may use its own props
instead (e.g. `vu-christmas-enquiry`'s `thankYouTitle` / `thankYouBody`);
list it in the guard's `SUCCESS_COPY`.

Plus a label prop for every input (`nameLabel`, `emailLabel`, …; §4), and on
the first field of the group that holds this copy, the help text that tells
the owner where messages go (exactly):

> Messages from this form are emailed to Project Settings → Email (or your Olivv account email when that's empty), with replies going to the visitor, and saved in Dashboard → Messages.

Never an endpoint / action URL prop (§3).

| Status    | Shows                                                            | Prop                             |
| --------- | ---------------------------------------------------------------- | -------------------------------- |
| `sending` | `aria-busy` on the form, busy label, native button disabled (§7) | `sendingLabel`                   |
| `success` | thank-you text, form reset                                       | `successMessage`                 |
| `error`   | the failure text, then the email hint when it applies            | `errorMessage`, `errorEmailHint` |
| `preview` | the preview notice, naming the email messages go to              | `previewMessage`                 |

- Every copy string is a schema prop with a sensible default and a panel
  field, so authors can translate it.
- Show the block's `errorMessage`, not the runtime's `error`: the block's
  copy is in the site's language.

**The preview notice** shows wherever nothing is sent: Olivv's editor, this
builder, any preview. `previewMessage` defaults to exactly:

> Preview: nothing was sent. On your published site, messages are emailed to {email} and saved under Messages in your dashboard.

`{email}` renders as:

```ts
(useSiteConfig().email ?? "").trim() || "your Olivv account email";
```

`useSiteConfig().email` is the owner's Project Settings → Email; the editor
provides it, and it is where Olivv actually sends the message. Never use the
block's display or fallback email here (`fallbackEmail`, `email`, …): that
is not where messages go.

**The error.** `errorMessage` defaults to:

> Sorry, your message couldn't be sent. Please try again.

After it comes `errorEmailHint`, default:

> You can also email us at {email}.

Every message form has `errorEmailHint`, under exactly that name: Olivv's
editor looks for it and, for those blocks only, shows a card at the top of
the Content tab saying which email the messages go to.

The hint shows only when all three hold:

- the status is `error`;
- the hint is non-empty (trimmed); an empty hint hides it;
- the restaurant's display email (§8),
  `(useSiteConfig().email || props.fallbackEmail).trim()`, is non-empty. A
  block without an email prop uses `(useSiteConfig().email ?? '').trim()`.

There `{email}` renders as a `mailto:` link styled like the block's other
links.

```tsx
/** `copy` with each `{email}` replaced by `email` (text or a link). */
const withEmail = (copy: string, email: ReactNode) =>
  copy.split("{email}").map((part, i) => (
    <Fragment key={i}>
      {i > 0 && email}
      {part}
    </Fragment>
  ));

// in the component
const site = useSiteConfig();
/** Where Olivv emails the message: Project Settings → Email, else the account email. */
const recipient = (site.email ?? "").trim() || "your Olivv account email";
/** The restaurant's display email (§8): the error hint's mailto, never the preview's. */
const contactEmail = (site.email || props.fallbackEmail).trim();
const emailHint = props.errorEmailHint.trim();

const statusText =
  status === "success" ? (
    props.successMessage
  ) : status === "error" ? (
    <>
      {props.errorMessage}
      {emailHint && contactEmail ? (
        <>
          {" "}
          {withEmail(
            emailHint,
            <a className="xyz__link" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>,
          )}
        </>
      ) : null}
    </>
  ) : status === "preview" ? (
    withEmail(props.previewMessage, recipient)
  ) : null;
```

**The panel.** There is no Submission or endpoint group or field. The copy
props sit with the rest of the form's copy, and these `help` texts are
exact:

- The first field of the group holding the form-state copy (`sendingLabel`,
  `successMessage`, `errorMessage`, …):

  > Messages from this form are emailed to Project Settings → Email (or your Olivv account email when that's empty), with replies going to the visitor, and saved in Dashboard → Messages.

- `previewMessage`:

  > Shown only in the editor and previews, never on your live site. {email} becomes your Project Settings email.

- `errorEmailHint`:

  > {email} becomes your restaurant email. Leave empty to hide.

The first help and the `errorMessage` default contain `'`: in `panel.yaml`
double-quote them, as below (or double the `'` inside single quotes).

```yaml
- id: form
  label: Form
  fields:
    - path: nameLabel # the group's first field
      widget: text
      label: Name field
      help: "Messages from this form are emailed to Project Settings → Email (or your Olivv account email when that's empty), with replies going to the visitor, and saved in Dashboard → Messages."
      default: "Name"
    # … the other labels, sendingLabel, successMessage …
    - path: errorMessage
      widget: text
      label: Failed message
      default: "Sorry, your message couldn't be sent. Please try again."
    - path: errorEmailHint
      widget: text
      label: Email hint after the failed message
      help: "{email} becomes your restaurant email. Leave empty to hide."
      default: "You can also email us at {email}."
    - path: previewMessage
      widget: text
      label: Preview notice
      help: "Shown only in the editor and previews, never on your live site. {email} becomes your Project Settings email."
      default: "Preview: nothing was sent. On your published site, messages are emailed to {email} and saved under Messages in your dashboard."
```

## 7. Accessibility

- Every control has a label: visible, or `className` sr-only with
  `htmlFor`.
- One live region, always in the DOM: `<p role="status" aria-live="polite">`
  holding the status text (empty when idle), so success, error and preview
  are announced.
- Field errors: `aria-invalid` and `aria-describedby` pointing at the error
  text; focus the first invalid field on submit.
- `autoComplete` on name / email / tel inputs; `inputMode="tel"` for phone.
- The submit button is a real `type="submit"` button: `useHost().Button`
  when present, else the native button. The host Button takes no `disabled`,
  so the handler's `if (sending) return` guards double submits, the form
  gets `aria-busy={sending}`, and the label switches to `sendingLabel`; the
  native button also gets `disabled={sending}`.

## 8. The restaurant's email in the contact details

`(useSiteConfig().email || props.fallbackEmail).trim()`: the owner's
published contact email, else the block's default. Hide the row when both
are empty. `fallbackEmail` is the name for new blocks; a pushed block keeps
its existing prop name (`email`, …). The error hint (§6) links this email;
the preview notice never shows the block's default.

**Never rename a prop of a pushed block**, and remove one only when it is
dead after the change: pages on Olivv store values by prop name, and a
rename silently drops them. Dead under this contract, so remove them: the
endpoint prop (`formEndpoint`, `actionUrl`, `formAction`), and mailto copy
once the automatic mailto is gone. The values pages stored for a removed prop
are then ignored. Add new copy props (`previewMessage`, `errorEmailHint`)
with defaults; a changed default reaches only pages that never stored their
own value for that prop.

## 9. Check it

1. `bun test ./scripts/tests/site-forms.test.ts` passes (and the whole
   `bun test ./scripts`).
2. In the builder (`pnpm dev`) or Olivv's editor: fill the form and submit →
   the preview notice shows, naming the email (Project Settings → Email, or
   "your Olivv account email" when that is empty, as in the builder), and
   the network tab has **no** request.
3. After a push and a republish, on the published staging site: submit →
   success; the message reaches the email the preview notice named and
   appears in the dashboard's **Messages** tab. A second submit within 2 s
   of page load is rejected.
4. Then the block checklist as usual.
