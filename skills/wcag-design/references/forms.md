# Forms, errors and sign-in

Open this for labels, instructions, validation, autofill, sign-in, time limits and confirmations. "Scan: silent" means axe reports no A or AA failure. Its best-practice rules may still say something.

## Contents
1. Labels and hints · 2. Error on a field · 3. Error summary · 4. Autofill · 5. Sign-in · 6. Groups of options · 7. Short fixes

## 1. Labels and hints (3.3.2, 1.3.1, 4.1.2)
**Spot it:** text beside a field that isn't connected to it, or a placeholder used as the only label. axe accepts a placeholder as a name, but it disappears as soon as someone types.
<!-- example: label-hint broken axe=label -->
```html
<span>Phone number</span>
<input name="phone">
```
<!-- example: label-hint fixed -->
```html
<label for="phone">Phone number</label>
<p id="phone-hint">We'll only call about a delivery</p>
<input id="phone" name="phone" type="tel" autocomplete="tel" aria-describedby="phone-hint">
```
Mark required fields in words, "(required)", as well as with the `required` attribute. If you keep a visible label, don't add an `aria-label` that says something different (2.5.3).

**Confirm it:** click the label. The field gets focus.

## 2. Error on a field (3.3.1, 3.3.3, 1.4.1)
**Spot it:** a class such as `is-invalid` that only changes the border, or a message that isn't tied to its field. **Scan: silent.**
<!-- example: error-message broken axe=none -->
```html
<label for="zip">ZIP code</label>
<input id="zip" value="652" style="border:2px solid #c00">
```
<!-- example: error-message fixed -->
```html
<label for="zip">ZIP code</label>
<input id="zip" value="652" aria-invalid="true" aria-describedby="zip-error" style="border:2px solid #c00">
<p id="zip-error">Enter a 5-digit ZIP code, for example 65201.</p>
```
In React:
<!-- example: error-message broken axe=none -->
```jsx
export default function ZipField({ error = 'Invalid' }) {
  return (
    <div>
      <label>ZIP code <input className={error ? 'is-invalid' : ''} title={error} /></label>
    </div>
  );
}
```
<!-- example: error-message fixed -->
```jsx
import { useId } from 'react';

export default function ZipField({ error = 'Enter a 5-digit ZIP code, for example 65201.' }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>ZIP code</label>
      <input id={id} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} />
      {error && <p id={`${id}-error`}>{error}</p>}
    </div>
  );
}
```
Say how to fix it, not only that it's wrong. Validate when the person leaves the field or submits, not on every key press.

**Confirm it:** move to the field with a screen reader. It reads the label, "invalid" and the message.

## 3. Error summary on submit (3.3.1, 2.4.3, 4.1.3)
**Spot it:** submitting does nothing visible, or errors appear off screen. **Scan: silent.**
<!-- example: error-summary broken axe=none -->
```html
<form onsubmit="event.preventDefault(); document.getElementById('email').style.borderColor = 'red'">
  <label for="email">Email</label> <input id="email" name="email">
  <button>Continue</button>
</form>
```
<!-- example: error-summary fixed -->
```html
<form novalidate>
  <div id="error-summary" tabindex="-1" role="group" aria-labelledby="error-title" hidden>
    <h2 id="error-title">There's a problem</h2>
    <ul></ul>
  </div>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email">
  <p id="email-error" hidden></p>
  <button>Continue</button>
</form>
<script>
  const form = document.querySelector('form');
  const summary = document.getElementById('error-summary');
  form.addEventListener('submit', (event) => {
    const email = form.elements.email;
    const message = email.value.includes('@') ? '' : 'Enter an email address, for example ana@example.com.';
    const error = document.getElementById('email-error');
    error.textContent = message;
    error.hidden = !message;
    email.toggleAttribute('aria-invalid', false);
    email.removeAttribute('aria-describedby');
    summary.hidden = !message;
    if (!message) return;
    event.preventDefault();
    email.setAttribute('aria-invalid', 'true');
    email.setAttribute('aria-describedby', 'email-error');
    const link = Object.assign(document.createElement('a'), { href: '#email', textContent: message });
    const item = document.createElement('li');
    item.append(link);
    summary.querySelector('ul').replaceChildren(item);
    summary.focus();
  });
</script>
```
For a form with one or two fields, moving focus to the first field with an error is enough.

**Confirm it:** submit with mistakes, using only the keyboard. Focus moves to the summary, and each link goes to its field.

## 4. Autofill (1.3.5)
**Spot it:** fields about the person using the form with a missing or made-up `autocomplete`. axe catches invalid values, not missing ones.
<!-- example: autocomplete broken axe=autocomplete-valid -->
```html
<label for="mail">Email</label> <input id="mail" autocomplete="e-mail">
```
<!-- example: autocomplete fixed -->
```html
<label for="mail">Email</label> <input id="mail" type="email" autocomplete="email">
```
Common values: `name`, `given-name`, `family-name`, `email`, `tel`, `street-address`, `postal-code`, `country-name`, `bday`, `cc-number`, `username`, `current-password`, `new-password`, `one-time-code`. This applies to details about the user, not about someone else.

## 5. Sign-in (3.3.8)
**Spot it:** blocked paste, `autocomplete="off"` on sign-in fields, one box per digit of a code, or a puzzle with no alternative. **Scan: silent.**
<!-- example: login-paste broken axe=none -->
```html
<label for="pw">Password</label>
<input id="pw" type="password" autocomplete="off" onpaste="return false">
```
<!-- example: login-paste fixed -->
```html
<label for="pw">Password</label>
<input id="pw" type="password" autocomplete="current-password">
```
- Never block paste or password managers. Look for `onpaste`, `preventDefault` in paste handlers, and scripts that clear fields.
- One-time codes: one field with `autocomplete="one-time-code"` and `inputmode="numeric"`.
- Remembering a password counts as a memory test. It's allowed only because paste and password managers help. Passkeys and email links avoid it.

**Confirm it:** sign in with a password manager, and by pasting.

## 6. Groups of options (1.3.1, 3.3.2)
**Spot it:** radio buttons or checkboxes whose question is a plain paragraph. **Scan: silent.**
<!-- example: radio-group broken axe=none -->
```html
<p>How should we contact you?</p>
<label><input type="radio" name="contact" value="email"> Email</label><br><br>
<label><input type="radio" name="contact" value="phone"> Phone</label>
```
<!-- example: radio-group fixed -->
```html
<fieldset>
  <legend>How should we contact you?</legend>
  <label><input type="radio" name="contact" value="email"> Email</label><br><br>
  <label><input type="radio" name="contact" value="phone"> Phone</label>
</fieldset>
```
**Confirm it:** Tab into the group with a screen reader. It reads the question, then the option.

## 7. Short fixes
- **Change on input (3.2.2):** a `<select>` that navigates or submits on `change` needs a button instead, or a warning before the control.
- **Time limits (2.2.1):** let people turn off, adjust or extend them. Warn at least 20 seconds ahead and extend with one simple action. Replace `<meta http-equiv="refresh">` with a link or a server redirect. Real-time events, essential limits and limits over 20 hours are exempt.
- **Serious submissions (3.3.4):** for legal, financial, test or stored-data changes, make them reversible, check for mistakes, or show a review step.
- **Asked twice (3.3.7):** within one process, fill in or offer what they already entered, such as "Same as delivery address". Re-entering for security is exempt.
