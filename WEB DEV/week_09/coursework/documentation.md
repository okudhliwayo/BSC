# Week 9

## Brief :  *Life of a personal object*

" Using GSAP techniques from this week's class, create a scrollytelling website to design and build a story about on object"

I wanted to explore how animation could contribute to a narrative rather than simply act as a decorative feature on a website

### Initial ideation

As an independent musician currently working on an EP titled "In other words," I wanted to create something that connected my musical practice with web development

I began exploring different physical music formats as potential objects:

Vinyl: Scroll-controlled rotation, record sleeves and grooves.


Cassette: Rotating reels and unravelling magnetic tape.

CD: Reflective surfaces, rotation and interactive album booklets.

Although these objects primarily serve the same function, they offer different opportunities for visual storytelling and interaction.

Rather than focusing solely on the physical history of an object, I wanted to explore how an object can contain and preserve personal experiences through music

### Website research

### INSPO 1: BOOST
I selected a website i sourced from the GSAP community forum called BOOST, which a immunity vitamin company,as a reference for exploring how a physical object could become the focal point of a digital experience. I wanted to investigate how product presentation techniques could be adapted to a more personal, narrative driven website
![BOOST](./assets/BOOST.gif)


 https://takeboost.com/shop 


### INSPO 2: SHEBAD
![SHEBAD](./assets/SHEBAD.gif)

— https://shebad.ca

One interaction that particularly interested me was the vinyl graphic associated with the band's single, which rotates in response to scrolling.

I liked how the animation was directly related to the object being represented. Rather than introducing an unrelated visual effect, the interaction mimicked the physical movement of a record

This inspired me to experiment with linking the rotation of a musical object to the user's scroll position

### Initial concept

My initial concept is to create an interactive representation of my upcoming EP, where scrolling through the website allows the audience to discover each song and its emotional significance

### MOODBOARD

<img src="./assets/GSAP MOODBOARD.jpg" alt="MOODBOARD" width="600">

I explored visual references from physical album packaging and  analogue music formats. I was especially interested in how this could be translated into a digital experience through movement and interaction

I used  a muted colour palette which is in theme for other aspects of my webiste to create an experience that resembles an interactive album rather than a conventional promotional website.

### INitial sketches

#### A - Centred object
<img src="./assets/IMG_0904.JPG" alt="A" width="400">

Record stays in the centre whilst track info chnages

#### B - Split composition
<img src="./assets/IMG_0901.JPG" alt="B" width="400">

When user scrolls throigh one it pushes the vinyl to the </br>
side and shows cd on one side and song information on the other

#### C - Oversized record
<img src="./assets/IMG_0903.JPG" alt="C" width="400">

The cd expands beyond viewport when the user scrolls </br>
again as a transition to the next track

#### D - Album packaging
<img src="./assets/IMG_0902.JPG" alt="D" width="400">

After going through all the tracks, the record physically </br>
emerges its sleeve as the user scrolls agaim

### LOW FIDELITY WIREFRAMES

#### *Figma*
<img src="./assets/WIREFRAME1.png" alt="WIREFRAME1" width="400">
<img src="./assets/WIREFRAME2.png" alt="WIREFRAME2" width="400">
<img src="./assets/WIREFRAME3.png" alt="WIREFRAME3" width="400">
<img src="./assets/WIREFRAME4.png" alt="WIREFRAME4" width="400">


I developed  some low fidelity wireframes to establish the visual hierarchy and positioning of the main elements.</br>
The record rstays as a recurring visual element while the track titles, </br>
descriptions and other content  should change as the user scrolls

I intentionally avoided focusing on colour and detailed styling at this stage so that I could concentrate on layout </br>
navigation and the relationship between content and movement.

## Technical Dev

I start off by trying to recreate the figma prototype with the proposed  </br>
colour pallete from my moodboard. I was able to maintain consistency this way and make future changes if needed easily

```css
:root {
  --page: #1b1b1b;
  --navy: #1a1c2c;
  --tan: #9f8b68;
  --vinyl: #171717;
  --groove: #444444;
  --rim: #505050;
  --cream: #d9d0c1;
}
```

so rather than importing the vinyl as an image I decided to recreate it with HTML and CSS</br> I used boarder-radius: 50% to create circular elements and nested multiple circles of different dimensions to represent the grooves of the record

```css
.record {
/* all the other code */
  border-radius: 50%;    /* turns the square into a circle */
}
```

I used AI to assist me in translating my Figma design into HTML and CSS with the positioning and layering of the different elements

Relative and absolute positioning helped me recreate the layout more accurate and it also helped me learn that placing the record before the sleeve in the HTML allows the sleeve to sit on top of it, creating the illusion of the record being partially tucked inside

```css
/*Claude Sonnet 5.5 (2026). AI-Generated Code Snippet for CSS [Code generated by AI]*/
.groove {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);  /* centres it on the record */
  border: 2px solid var(--groove);
  border-radius: 50%;
}


.groove-1 { width: 287px; height: 287px; }
.groove-2 { width: 255px; height: 255px; }
.groove-3 { width: 206px; height: 206px; }
.groove-4 { width: 159px; height: 159px; }
/* end of AI generated code*/
```

I used CSS Grid to centre the overall composition and Flexbox to centre the EP title within the sleeve.

```css
.sleeve {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-bottom: 18px;
}
```


<img src="./assets/HTML.png" alt="HTML" width="400">

at this stage i did import the GSAP library, but didn't implement it yet in script.js at this point because </br>
i wasn't 100% confident tackling it in tandum


*html*
```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>

<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js"></script>

<script src="script.js"></script>
```

*javascript*

## Initial GSAP experiement

```javascript
gsap.registerPlugin(ScrollTrigger);

gsap.to(".record",{
  x: 150,
  duration: 2
});
```
I started off with a simple animation moving the vinyl 150 pixels to the right over a durtion of 2 seconds. I wanted to test whether i could animate the existing CSS genertaed object befpre introducing scroll based interaction

### Animation issue

<img src="./assets/FAILED IMAGE.png" alt="FAILED" width="400">

I noticed the yellow circle that was supposed to be in the middle of the vinyl was misplaced/stuck in place. I mustve created the centre label as a seperate html element rather than nesting it in the record. GSAP only animated the rest of the record and its child elements

### Fixed HTML

```html
<div class="record" aria-hidden="true">
      <div class="groove groove-1"></div>
      <div class="groove groove-2"></div>
      <div class="groove groove-3"></div>
      <div class="groove groove-4"></div>
        <div class="label" aria-hidden="true"></div>
    </div>
  ```

  ```css
  .label {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%); /*position to be relative to the record*/
  ```

  I moved the centre label inside the record element and adjusted the positioning in CSS
  This helped me understand the relationships between parent and child elements a little better, especially when animating objects made up of these multiple elements

## Adjusted scene
<video src="./assets/AMENDED.mov" width="600" autoplay loop muted controls></video>

## Scroll Trigger
I explored how the scrub property links the progress of an animation to the user's scroll position. I also used markers to visualise where the animation begins and ends

``` javascript
gsap.to(".record", {
    x: 150,
    ease: "none",
    scrollTrigger: {
        scrub: true,
        markers: true
    }
});
```

<img src="./assets/markers.png" alt="FAILED" width="400">

I increased the height of the page to create enough scrolling space and used sticky positioning to keep the composition visible while scrolling.

```css

body {
  min-height: 300vh;
  display: block; 
}

```

This experiment was intended to establish the basic interaction before introducing more complex animations, such as rotation and the gradual reveal of the tracklist

<video src="./assets/SCROLL WORKING.mov" width="600" autoplay loop muted controls></video>

Luckily the motion behaves as intended and I found this task particularly useful because it allowed me to explore how I could bring my Figma designs to life beyond just recreating them in HTML and CSS. One thing I hadn't really considered before was how something could look visually correct but behave completely differently once animated, as I discovered with the centre label of the vinyl.

I've decided to keep the animation fairly simple for this weekly task, as I would like to explore GSAP further within my final portfolio website. This will include experimenting with rotation, revealing the individual tracks and using scrolling as a way of telling a story rather than just navigating a page


### **AI Declaration**

*I used Claude and ChatGPT to support the technical development and documentation of this task. Claude was used to assist with translating my Figma design into HTML and CSS, while ChatGPT was used to explore GSAP and ScrollTrigger, troubleshoot errors and explain how different parts of the code functioned*

*All other sections of code were written independently. The concept, visual direction and design decisions were my own*






