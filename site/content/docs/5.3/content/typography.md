---
layout: docs
title: Typography
description: Documentation and examples for Bootstrap typography, including global settings, headings, body text, lists, and more.
group: content
toc: true
---

## Global settings

Bootstrap sets basic global display, typography, and link styles. When more control is needed, check out the [textual utility classes]({{< docsref "/utilities/text" >}}).

- Use a [native font stack]({{< docsref "/content/reboot#native-font-stack" >}}) that selects the best `font-family` for each OS and device.
- For a more inclusive and accessible type scale, we use the browser's default root `font-size` (typically 16px) so visitors can customize their browser defaults as needed.
- Use the `$font-family-base`, `$font-size-base`, and `$line-height-base` attributes as our typographic base applied to the `<body>`.
- Set the global link color via `$link-color`.
- Use `$body-bg` to set a `background-color` on the `<body>` (`#fff` by default).

These styles can be found within `_reboot.scss`, and the global variables are defined in `_variables.scss`. Make sure to set `$font-size-base` in `rem`.

## Headings

All HTML headings, `<h1>` through `<h6>`, are available.

{{< bs-table >}}
| Heading | Example |
| --- | --- |
| `<h1></h1>` | <span class="h1 d-inline-block">h1. Bootstrap heading</span> |
| `<h2></h2>` | <span class="h2 d-inline-block">h2. Bootstrap heading</span> |
| `<h3></h3>` | <span class="h3 d-inline-block">h3. Bootstrap heading</span> |
| `<h4></h4>` | <span class="h4 d-inline-block">h4. Bootstrap heading</span> |
| `<h5></h5>` | <span class="h5 d-inline-block">h5. Bootstrap heading</span> |
| `<h6></h6>` | <span class="h6 d-inline-block">h6. Bootstrap heading</span> |
{{< /bs-table >}}

```html
<h1>h1. Bootstrap heading</h1>
<h2>h2. Bootstrap heading</h2>
<h3>h3. Bootstrap heading</h3>
<h4>h4. Bootstrap heading</h4>
<h5>h5. Bootstrap heading</h5>
<h6>h6. Bootstrap heading</h6>
```

`.h1` through `.h6` classes are also available, for when you want to match the font styling of a heading but cannot use the associated HTML element.

{{< example >}}
<p class="h1">h1. Bootstrap heading</p>
<p class="h2">h2. Bootstrap heading</p>
<p class="h3">h3. Bootstrap heading</p>
<p class="h4">h4. Bootstrap heading</p>
<p class="h5">h5. Bootstrap heading</p>
<p class="h6">h6. Bootstrap heading</p>
{{< /example >}}

### Heading sizes

<span class="badge badge-az-custom">Custom Arizona Bootstrap Styling</span>

Heading sizes come from the Arizona Digital design tokens. They are fluid: each heading grows smoothly from its mobile size at the `sm` breakpoint (576px) to its desktop size at the `xl` breakpoint (1200px). Headings in Garamond Premier Pro (see [mixed headings](#mixed-headings) and [serif headings](#serif-headings) below) use their own, slightly larger scale. All headings are semibold (600).

{{< bs-table >}}
| Heading | Proxima Nova, mobile → desktop | Garamond Premier Pro, mobile → desktop |
| --- | --- | --- |
| `<h1>` | 36px / 44px → 44px / 52px | 40px / 48px → 48px / 56px |
| `<h2>` | 32px / 40px → 38px / 46px | 36px / 44px → 42px / 50px |
| `<h3>` | 28px / 36px → 32px / 40px | 32px / 40px → 36px / 44px |
| `<h4>` | 26px / 34px → 28px / 36px | 28px / 36px → 30px / 38px |
| `<h5>` | 22px / 30px | 24px / 32px |
| `<h6>` | 18px / 26px | 20px / 28px |
{{< /bs-table >}}

Sizes are shown as font size / line height.

### Mixed headings

<span class="badge badge-az-custom">Custom Arizona Bootstrap Class</span>

Add the `.az-headings-mixed` class to a container (such as `<body>` or any wrapping element) to switch that container's `<h1>`-`<h3>` and `.h1`-`.h3` to the serif type stack, leaving `<h4>`-`<h6>` and `.h4`-`.h6` on Proxima Nova.

{{< example >}}
<div class="az-headings-mixed">
  <h1>h1. Bootstrap heading</h1>
  <h2>h2. Bootstrap heading</h2>
  <h3>h3. Bootstrap heading</h3>
  <h4>h4. Bootstrap heading</h4>
  <h5>h5. Bootstrap heading</h5>
  <h6>h6. Bootstrap heading</h6>
</div>
{{< /example >}}

`.h1` through `.h6` classes can also be used in place of the associated HTML element within a container using `.az-headings-mixed`. The class decides both the font and the size, so `<h2 class="h4">` uses Proxima Nova at the `<h4>` size, and `<h4 class="h2">` uses the serif type stack at the `<h2>` size.

{{< example >}}
<div class="az-headings-mixed">
  <p class="h1">h1. Bootstrap heading</p>
  <p class="h2">h2. Bootstrap heading</p>
  <p class="h3">h3. Bootstrap heading</p>
  <p class="h4">h4. Bootstrap heading</p>
  <p class="h5">h5. Bootstrap heading</p>
  <p class="h6">h6. Bootstrap heading</p>
</div>
{{< /example >}}

### Serif headings

<span class="badge badge-az-custom">Custom Arizona Bootstrap Class</span>

Add the `.az-headings-serif` class to a container (such as `<body>` or any wrapping element) to switch all of that container's `<h1>`-`<h6>` and `.h1`-`.h6` to the serif type stack.

{{< example >}}
<div class="az-headings-serif">
  <h1>h1. Bootstrap heading</h1>
  <h2>h2. Bootstrap heading</h2>
  <h3>h3. Bootstrap heading</h3>
  <h4>h4. Bootstrap heading</h4>
  <h5>h5. Bootstrap heading</h5>
  <h6>h6. Bootstrap heading</h6>
</div>
{{< /example >}}

`.h1` through `.h6` classes can also be used in place of the associated HTML element within a container using `.az-headings-serif`.

{{< example >}}
<div class="az-headings-serif">
  <p class="h1">h1. Bootstrap heading</p>
  <p class="h2">h2. Bootstrap heading</p>
  <p class="h3">h3. Bootstrap heading</p>
  <p class="h4">h4. Bootstrap heading</p>
  <p class="h5">h5. Bootstrap heading</p>
  <p class="h6">h6. Bootstrap heading</p>
</div>
{{< /example >}}

### Nesting heading styles

`.az-headings-mixed` and `.az-headings-serif` can be nested. Headings follow the nearest container, so a section with `.az-headings-mixed` inside a page with `.az-headings-serif` has mixed headings.

{{< example >}}
<div class="az-headings-serif">
  <h4>h4. Serif heading</h4>
  <div class="az-headings-mixed">
    <h3>h3. Mixed heading, serif</h3>
    <h4>h4. Mixed heading, Proxima Nova</h4>
  </div>
</div>
{{< /example >}}

### Switching a single heading's font without a wrapper

Each heading sets its font from a `--az-heading-font-family` custom property. Setting it directly on one heading switches that heading's font, for a one-off case that doesn't need a wrapping element or a new utility class. This changes only the font, not the size: outside a serif or mixed container, the heading keeps the Proxima Nova sizes.

{{< example >}}
<h2 style="--az-heading-font-family: garamond-premier-pro, Georgia, 'Times New Roman', serif;">h2. Just this heading, in serif</h2>
{{< /example >}}

### Customizing headings

Use the included utility classes to recreate the small secondary heading text from Bootstrap 3.

{{< example >}}
<h3>
  Fancy display heading
  <small class="text-body-secondary">With faded secondary text</small>
</h3>
{{< /example >}}

## Display headings

Traditional heading elements are designed to work best in the meat of your page content. When you need a heading to stand out, consider using a **display heading**—a larger, slightly more opinionated heading style.

<div class="bd-example">
  <div class="display-1 pb-3 mb-3 border-bottom">Display 1</div>
  <div class="display-2 pb-3 mb-3 border-bottom">Display 2</div>
  <div class="display-3 pb-3 mb-3 border-bottom">Display 3</div>
  <div class="display-4 pb-3 mb-3 border-bottom">Display 4</div>
  <div class="display-5 pb-3 mb-3 border-bottom">Display 5</div>
  <div class="display-6">Display 6</div>
</div>

```html
<h1 class="display-1">Display 1</h1>
<h1 class="display-2">Display 2</h1>
<h1 class="display-3">Display 3</h1>
<h1 class="display-4">Display 4</h1>
<h1 class="display-5">Display 5</h1>
<h1 class="display-6">Display 6</h1>
```

Display headings are configured via the `$display-font-sizes` Sass map and two variables, `$display-font-weight` and `$display-line-height`.

Display headings are customizable via two variables, `$display-font-family` and `$display-font-style`.

{{< scss-docs name="display-headings" file="scss/_variables.scss" >}}

## Lead

Make a paragraph stand out by adding `.lead`.

{{< example >}}
<p class="lead">
  This is a lead paragraph. It stands out from regular paragraphs.
</p>
{{< /example >}}

## Inline text elements

Styling for common inline HTML5 elements.

{{< example >}}
<p>You can use the mark tag to <mark>highlight</mark> text.</p>
<p><del>This line of text is meant to be treated as deleted text.</del></p>
<p><s>This line of text is meant to be treated as no longer accurate.</s></p>
<p><ins>This line of text is meant to be treated as an addition to the document.</ins></p>
<p><u>This line of text will render as underlined.</u></p>
<p><small>This line of text is meant to be treated as fine print.</small></p>
<p><strong>This line rendered as bold text.</strong></p>
<p><em>This line rendered as italicized text.</em></p>
{{< /example >}}

Beware that those tags should be used for semantic purpose:

- `<mark>` represents text which is marked or highlighted for reference or notation purposes.
- `<small>` represents side-comments and small print, like copyright and legal text.
- `<s>` represents element that are no longer relevant or no longer accurate.
- `<u>` represents a span of inline text which should be rendered in a way that indicates that it has a non-textual annotation.

If you want to style your text, you should use the following classes instead:

- `.mark` will apply the same styles as `<mark>`.
- `.small` will apply the same styles as `<small>`.
- `.text-decoration-underline` will apply the same styles as `<u>`.
- `.text-decoration-line-through` will apply the same styles as `<s>`.

While not shown above, feel free to use `<b>` and `<i>` in HTML5. `<b>` is meant to highlight words or phrases without conveying additional importance, while `<i>` is mostly for voice, technical terms, etc.

## Text utilities

Change text alignment, transform, style, weight, line-height, decoration and color with our [text utilities]({{< docsref "/utilities/text" >}}) and [color utilities]({{< docsref "/utilities/colors" >}}).

## Abbreviations

Stylized implementation of HTML's `<abbr>` element for abbreviations and acronyms to show the expanded version on hover. Abbreviations have a default underline and gain a help cursor to provide additional context on hover and to users of assistive technologies.

Add `.initialism` to an abbreviation for a slightly smaller font-size.

{{< example >}}
<p><abbr title="attribute">attr</abbr></p>
<p><abbr title="HyperText Markup Language" class="initialism">HTML</abbr></p>
{{< /example >}}

## Blockquotes

For quoting blocks of content from another source within your document. Wrap `<blockquote class="blockquote">` around any HTML as the quote.

{{< example >}}
<blockquote class="blockquote">
  <p>A well-known quote, contained in a blockquote element.</p>
</blockquote>
{{< /example >}}

### Naming a source

The HTML spec requires that blockquote attribution be placed outside the `<blockquote>`. When providing attribution, wrap your `<blockquote>` in a `<figure>` and use a `<figcaption>` or a block level element (e.g., `<p>`) with the `.blockquote-footer` class. Be sure to wrap the name of the source work in `<cite>` as well.

{{< example >}}
<figure>
  <blockquote class="blockquote">
    <p>A well-known quote, contained in a blockquote element.</p>
  </blockquote>
  <figcaption class="blockquote-footer">
    Someone famous in <cite title="Source Title">Source Title</cite>
  </figcaption>
</figure>
{{< /example >}}

### Alignment

Use text utilities as needed to change the alignment of your blockquote.

{{< example >}}
<figure class="text-center">
  <blockquote class="blockquote">
    <p>A well-known quote, contained in a blockquote element.</p>
  </blockquote>
  <figcaption class="blockquote-footer">
    Someone famous in <cite title="Source Title">Source Title</cite>
  </figcaption>
</figure>
{{< /example >}}

{{< example >}}
<figure class="text-end">
  <blockquote class="blockquote">
    <p>A well-known quote, contained in a blockquote element.</p>
  </blockquote>
  <figcaption class="blockquote-footer">
    Someone famous in <cite title="Source Title">Source Title</cite>
  </figcaption>
</figure>
{{< /example >}}

## Lists

### Triangles

<span class="badge badge-az-custom">Custom Arizona Bootstrap Class</span>

Add the `.az-list-triangles` class to your **unordered list** to replace the default bullets with triangles. Triangle list items function the same as an unordered list.

{{< example >}}
<ul class="az-list-triangles">
  <li>Lorem ipsum dolor sit amet</li>
  <li>Consectetur adipiscing elit</li>
  <li>Integer molestie lorem at massa</li>
  <li>Facilisis in pretium nisl aliquet</li>
  <li>Nulla volutpat aliquam velit</li>
</ul>
{{< /example >}}

### Focus points

<span class="badge badge-az-custom">Custom Arizona Bootstrap Class</span>

Add the `.az-list-focus-points` class to your **unordered list** to replace the default bullets with focus points. Focus point list items function the same as an unordered list.

{{< example >}}
<ul class="az-list-focus-points">
  <li>Lorem ipsum dolor sit amet</li>
  <li>Consectetur adipiscing elit</li>
  <li>Integer molestie lorem at massa</li>
  <li>This is a longer list item that runs past the width of its container and wraps onto a second line, so you can see that the marker stays put on the first line.</li>
  <li>Here is another long one. However far the text wraps, every line after the first stays lined up with the one above it instead of sliding back under the marker.</li>
</ul>
{{< /example >}}

### Checkmarks

<span class="badge badge-az-custom">Custom Arizona Bootstrap Class</span>

Add the `.az-list-checkmarks` class to your **unordered list** to replace the default bullets with checkmarks. Checkmark list items function the same as an unordered list.

{{< example >}}
<ul class="az-list-checkmarks">
  <li>Lorem ipsum dolor sit amet</li>
  <li>Consectetur adipiscing elit</li>
  <li>Integer molestie lorem at massa</li>
  <li>This is a longer list item that runs past the width of its container and wraps onto a second line, so you can see that the marker stays put on the first line.</li>
  <li>Here is another long one. However far the text wraps, every line after the first stays lined up with the one above it instead of sliding back under the marker.</li>
</ul>
{{< /example >}}

### Dark backgrounds

On a dark [`.text-bg-{color}` helper]({{< docsref "helpers/color-background" >}}) the checkmark switches to Rain, because its solid Arroyo Blue disc is too dark to read there. The focus point does not change — it keeps its Bougainvillea and Rain on every background.

{{< example >}}
<div class="text-bg-blue p-4">
  <ul class="az-list-checkmarks mb-5">
    <li>Lorem ipsum dolor sit amet</li>
    <li>Consectetur adipiscing elit</li>
  </ul>
  <ul class="az-list-focus-points mb-0">
    <li>Lorem ipsum dolor sit amet</li>
    <li>Consectetur adipiscing elit</li>
  </ul>
</div>
{{< /example >}}

### Nested lists

Nested lists inherit the marker and run tighter — 14px between items instead of 24px.

{{< example >}}
<ul class="az-list-checkmarks">
  <li>Lorem ipsum dolor sit amet</li>
  <li>Consectetur adipiscing elit, with a nested list:
    <ul>
      <li>Integer molestie lorem at massa</li>
      <li>Facilisis in pretium nisl aliquet</li>
      <li>Nulla volutpat aliquam velit</li>
    </ul>
  </li>
  <li>Vestibulum ante ipsum primis</li>
</ul>
{{< /example >}}

### Item spacing

The 24px gap between items is part of both styles, so there is nothing to add. If you are writing the markup yourself and want a different gap, override it with the [spacing utilities]({{< docsref "/utilities/spacing" >}}) on the list items.

{{< example >}}
<ul class="az-list-checkmarks">
  <li class="mb-1">Lorem ipsum dolor sit amet</li>
  <li class="mb-1">Consectetur adipiscing elit</li>
  <li>Integer molestie lorem at massa</li>
</ul>
{{< /example >}}

### Unstyled

Remove the default `list-style` and left margin on list items (immediate children only). **This only applies to immediate children list items**, meaning you will need to add the class for any nested lists as well.

{{< example >}}
<ul class="list-unstyled">
  <li>This is a list.</li>
  <li>It appears completely unstyled.</li>
  <li>Structurally, it's still a list.</li>
  <li>However, this style only applies to immediate child elements.</li>
  <li>Nested lists:
    <ul>
      <li>are unaffected by this style</li>
      <li>will still show a bullet</li>
      <li>and have appropriate left margin</li>
    </ul>
  </li>
  <li>This may still come in handy in some situations.</li>
</ul>
{{< /example >}}

### Inline

Remove a list's bullets and apply some light `margin` with a combination of two classes, `.list-inline` and `.list-inline-item`.

{{< example >}}
<ul class="list-inline">
  <li class="list-inline-item">This is a list item.</li>
  <li class="list-inline-item">And another one.</li>
  <li class="list-inline-item">But they're displayed inline.</li>
</ul>
{{< /example >}}

### Description list alignment

Align terms and descriptions horizontally by using our grid system's predefined classes (or semantic mixins). For longer terms, you can optionally add a `.text-truncate` class to truncate the text with an ellipsis.

{{< example >}}
<dl class="row">
  <dt class="col-sm-3">Description lists</dt>
  <dd class="col-sm-9">A description list is perfect for defining terms.</dd>

  <dt class="col-sm-3">Term</dt>
  <dd class="col-sm-9">
    <p>Definition for the term.</p>
    <p>And some more placeholder definition text.</p>
  </dd>

  <dt class="col-sm-3">Another term</dt>
  <dd class="col-sm-9">This definition is short, so no extra paragraphs or anything.</dd>

  <dt class="col-sm-3 text-truncate">Truncated term is truncated</dt>
  <dd class="col-sm-9">This can be useful when space is tight. Adds an ellipsis at the end.</dd>

  <dt class="col-sm-3">Nesting</dt>
  <dd class="col-sm-9">
    <dl class="row">
      <dt class="col-sm-4">Nested definition list</dt>
      <dd class="col-sm-8">I heard you like definition lists. Let me put a definition list inside your definition list.</dd>
    </dl>
  </dd>
</dl>
{{< /example >}}

## Responsive font sizes

In Bootstrap 5, we've enabled responsive font sizes by default, allowing text to scale more naturally across device and viewport sizes. Have a look at the [RFS page]({{< docsref "/getting-started/rfs" >}}) to find out how this works.

## CSS

### Heading CSS variables

<span class="badge badge-az-custom">Custom Arizona Bootstrap Styling</span>

Each heading level reads its font, size and line height from three CSS variables, shown here for `<h4>`:

- `--az-heading-h4-font-family`
- `--az-heading-h4-font-size`
- `--az-heading-h4-line-height`

The root element sets them to the Proxima Nova values, and `.az-headings-mixed` and `.az-headings-serif` set them on their container. A `.h4` class reads the same variables as `<h4>`.

`--az-heading-font-family` sets the font of every heading level that isn't fixed to Garamond Premier Pro. Set it on the root element to change the default heading font, or on an `.az-headings-serif` or `.az-headings-mixed` container to change that container's headings (h4–h6 only, for `.az-headings-mixed`). On any other wrapping element it has no effect, but setting it on a single heading switches that heading's font.

The values they point to are also CSS variables, set on the root element. For `<h4>`, they are `--az-font-size-fluid-h4` and `--az-line-height-fluid-h4` for Proxima Nova, and `--az-font-size-fluid-serif-h4` and `--az-line-height-fluid-serif-h4` for Garamond Premier Pro.

Heading sizes come from the Arizona Digital design tokens and follow the university's brand guidelines, so avoid overriding these variables. If a page needs a different size for one section, set the level's variable on a wrapping element:

{{< example >}}
<div style="--az-heading-h4-font-size: 1.5rem;">
  <h4>h4. Heading at 1.5rem</h4>
</div>
{{< /example >}}

Change the `--az-font-size-fluid-*` and `--az-line-height-fluid-*` variables only on the root element. The `--az-heading-*` variables read them where those are set, on the root element or a heading style container, so changing them on any other element has no effect.

### Sass variables

Headings have some dedicated variables for sizing and spacing.

{{< scss-docs name="headings-variables" file="scss/_variables.scss" >}}

Miscellaneous typography elements covered here and in [Reboot]({{< docsref "/content/reboot" >}}) also have dedicated variables.

{{< scss-docs name="type-variables" file="scss/_variables.scss" >}}

### Sass mixins

There are no dedicated mixins for typography, but Bootstrap does use [Responsive Font Sizing (RFS)]({{< docsref "/getting-started/rfs" >}}).
