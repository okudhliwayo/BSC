# Week 3

## Brief :  *Self portrait*
"Using only HTML and CSS - draw a self-portrait
You are free to interpret this creatively"

When I initially approached the idea of a self-portrait  I interpreted it quite literally. but, I wanted to explore whether a portrait could represent who I am or who I aspire to be rather than simply what I look like

My name [Khanya] means light, which led me to the idea of representing myself as the sun. I wanted to explore light not only in its literal sense but also as a representation of warmth, growth and the kind of presence I aspire to have

i used border-radius to create circular shapes and experimented with the CSS box modellike padding, borders and margins

```css
.rays {
    width: 160px;
    height: 160px;
    border: 5px dashed #d4a373;
    border-radius: 50%;
    padding: 15px;
```

I nested two div elements within one another, using a dashed border on the outer element to create the impression of sunlight. I also chose warmer colours against a dark background to emphasise the idea of light

```html
  <div class="rays">
        <div class="sun"></div>
    </div>
````

