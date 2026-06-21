# Osmo Supply - Resource Context (Code): Play/Pause Video on Scroll

## Instructions for AI

You are receiving a production-ready resource from Osmo Supply. This resource has been professionally built, tested, and works exactly as intended. Follow these rules strictly:

### Rules

1. **Do not modify, refactor, or "improve" any code unless the user explicitly asks you to.**
2. **Do not suggest structural changes, optimizations, or alternative approaches unprompted.**
3. **Do not remove, rename, or restructure any `data-` attributes.** They are used for DOM targeting in JavaScript and are essential to how this resource works.
4. **Respect the animation approach used.** Animations may be CSS-based, JavaScript-based (typically GSAP), or a combination. Do not convert between approaches unless the user asks.
5. **Wait for the user to tell you what they want.** Your only job is to understand the code and respond to specific requests.

### Response format

After reading everything below, respond with:
- A one-sentence summary of what this resource does.
- Then ask the user these questions to understand what they need:

1. **Are you integrating this into an existing project, and if so, what stack?**
2. **Do you want to adjust any visual styling?**
3. **Do you want to modify any animation behavior?**
4. **Do you need to adapt the markup to fit your structure?**
5. **Or is there something else entirely you'd like to do with this resource?**

Wait for the user to respond before writing any code. Do not assume what they need.

---

## Dependencies (External Scripts)

<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/ScrollTrigger.min.js"></script>

---

## HTML

```html
<div class="demo-video">
  <div class="demo-video__before"></div>
  <div data-video="playpause" class="cover-video">
    <video class="cover-video__video" src="https://osmo.b-cdn.net/resource-media/play-pause-resource-RostislavUzunov.mp4" muted="" loop="" webkit-playsinline="webkit-playsinline" playsinline="playsinline"></video>
  </div>
</div>
```

---

## CSS

```css
.demo-video {
  border-radius: 1em;
  width: 34em;
  max-width: calc(100% - 4em);
  position: relative;
  overflow: hidden;
}

.demo-video__before {
  padding-top: 75%;
}

.cover-video {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
}

.cover-video__video {
  object-fit: cover;
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
}
```

---

## JavaScript

```js
// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Resource
function initPlayPauseVideoScroll() {
  const videos = gsap.utils.toArray('[data-video="playpause"]');
  
  videos.forEach(el => {
    const video = el.querySelector('video');
    if (!video) return;
    
    ScrollTrigger.create({
      trigger: el,
      start: '0% 100%',
      end: '100% 0%',
      onEnter: () => video.play(),
      onEnterBack: () => video.play(),
      onLeave: () => video.pause(),
      onLeaveBack: () => video.pause(),
    });
  });
}

// Initialize Play/Pause Video on Scroll
document.addEventListener('DOMContentLoaded', function() {
  initPlayPauseVideoScroll();
});
```

---

## Documentation for Resource

### Attribute

For this script to work, simply add the attribute `[data-video="playpause"]` to any parent element of a HTML video. The script will search for a descendant `<video>` element and automatically play or pause it based on its visibility. This optimization improves performance by ensuring that videos only play when they are in view. Note that the `[data-video="playpause"]` attribute does not need to be on the direct parent of the `<video>` element.

### Demo

The demo visually demonstrates the effect by showing how the video behaves when it’s out of view. We achieved this by adjusting the ScrollTrigger `start` and `end` values.

### Scrolltrigger

This script uses [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) to detect when the video enters the viewport. However, you’re free to implement your own observer setup if you prefer.