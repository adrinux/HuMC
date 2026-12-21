---
title: "Hugo Shortcodes"
date: 2018-12-07T14:21:35Z
draft: false
type: "styleguide"
weight: 60
menu:
  styleguide
description: "Hugo shortcode examples and usage."
---

Hugo shortcode example output. View <code>test-site/content/styleguide/shortcodes.md</code> to see the code used.


### Hugo built in Shortocdes

See Hugo [shortcode documentation](https://gohugo.io/shortcodes/) for full list. Here are two common shortcodes.

----

#### figure

HTML Figure element with caption. For full list of attributes see [Figure shortcode documentation](https://gohugo.io/shortcodes/figure/).

{{< figure src="https://via.placeholder.com/200/c9177e.png" title="Placeholder Image" alt="Hugo pink via.placeholder.com image">}}

<hr style="clear: both">

#### param

Param grabs values set in front page matter. [Param shortcode documentation](https://gohugo.io/shortcodes/param/)

This page's weight is set to: {{< param weight >}}.

----

### Shortcodes included with theme

These shortcodes are included with this theme.

----

#### Multi format responsive images

Combines an HTML `<picture>` element with `source` and `srcset` attributes, uses Hugo's built in image processing to create multiple formats and different sizes.

##### Picture shortcode

The loadingAttribute is optional and should only be set if the value is `eager`. The default is lazy loading.

```golang
{{</*picture
  src="example.jpg"
  alt="Description of example photo"
  class="inline"
  loadingAttribute="eager"
*/>}}
```

##### Example picture output

{{< picture
  src="example.jpg"
  alt="Description of example photo"
  class="inline"
>}}

##### Files to edit when picture needs changed

- themes/bunait/layouts/shortcodes/picture.html
- themes/bunait/assets/css/styleguide.css
- content/styleguide/shortcodes.md (this page)

----
