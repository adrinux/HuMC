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

See Hugo [shortcode documentation](https://gohugo.io/content-management/shortcodes/) for full list. Here are two common shortcodes.

----

#### figure

HTML Figure element with caption. For full list of attributes see [Figure shortcode documentation](https://gohugo.io/content-management/shortcodes/#figure).

{{< figure src="https://via.placeholder.com/200/c9177e.png" title="Placeholder Image" alt="Hugo pink via.placeholder.com image">}}

<hr style="clear: both">

#### param

Param grabs values set in front page matter. [Param shortcode documentation](https://gohugo.io/content-management/shortcodes/#param)

This page's weight is set to: {{< param weight >}}.

----

### Shortcodes included with theme

These shortcodes are included with this theme.

----

#### Multi format responsive images with image srcset

Uses Hugo's built in image processing to create multiple formats of different sizes.

##### Picture shortcode

```golang
{{</*picture
  src="example.jpg"
  alt="Description of example photo"
  class="normal"
  loadingAttribute="lazy"
  sizes="100vw"
*/>}}
```

##### Example picture output

{{< picture
  src="example.jpg"
  alt="Description of example photo"
  class="normal"
  loadingAttribute="lazy"
  sizes="100vw"
>}}

#### Responsive Images with image srcset

MDN documentation for image [srcset](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images#Resolution_switching_Different_sizes).

img-auto-src will use Hugo's built in image processing to create the resized images.

----

##### img-auto-src shortcode

```golang
{{</*img-auto-src
  src="example.jpg"
  alt="Description of example photo"
  class="normal"
  loadingAttribute="lazy"
  sizes="100vw"
*/>}}
```

##### Example img-auto-src output

{{< img-auto-src
  src="example.jpg"
  alt="Description of example photo"
  class="normal"
  loadingAttribute="lazy"
  sizes="100vw"
>}}

##### Files to edit when img-auto-src needs change

- themes/bunait/layouts/shortcodes/img-auto-src.html
- themes/bunait/assets/css/styleguide.css
- content/styleguide/shortcodes.md (this page)


----

#### Responsive Figure with image srcset

##### Example shortcode

```golang
{{</*figure-imgsrc src="styleguide/shortcodes/example.jpg"
  title="The optional figure title"
  caption="An optional caption for this test figure."
  class="responsive"
*/>}}
```

##### Example output

{{< figure-imgsrc src="/styleguide/shortcodes/example.jpg" title="The optional figure title" caption="An optional caption for this test figure." class="responsive" >}}

##### File to edit when this needs to change

- themes/bunait/layouts/shortcodes/figure-imgsrc.html
- themes/bunait/assets/css/styleguide.css
- content/styleguide/shortcodes.md (this page)
