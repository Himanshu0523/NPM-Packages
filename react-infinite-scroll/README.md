# react-infinite-scroll

[![license](https://img.shields.io/npm/l/react-infinite-scroll.svg)](LICENSE)

A lightweight and customizable infinite scrolling component for React.

Create smooth horizontal scrolling sections with support for text, cards, images, icons, and custom React components.

---

## Features

* 🚀 Lightweight and easy to use
* 🎨 Supports any React content
* 🔁 Seamless infinite scrolling
* ⏸️ Pause on hover support
* ↔️ Left and right scrolling directions
* ⚡ React 18+ compatible
* 📦 Easy npm installation
* 🛠 Custom styling support

---

## Installation

```bash
npm install react-infinite-scroll
```

---

## Usage

```jsx
import InfiniteScroll from "react-infinite-scroll";

function App() {
  const technologies = [
    "React",
    "Node.js",
    "MongoDB",
    "Express"
  ];

  return (
    <InfiniteScroll>
      {technologies.map((tech, index) => (
        <div key={index}>
          {tech}
        </div>
      ))}
    </InfiniteScroll>
  );
}

export default App;
```

---

## Image Example

```jsx
import InfiniteScroll from "react-infinite-scroll";

function App() {
  const images = [
    "https://picsum.photos/300/200?1",
    "https://picsum.photos/300/200?2",
    "https://picsum.photos/300/200?3"
  ];

  return (
    <InfiniteScroll duration={20}>
      {images.map((src, index) => (
        <img
          key={index}
          src={src}
          alt={`img-${index}`}
        />
      ))}
    </InfiniteScroll>
  );
}

export default App;
```

---

## Props

| Prop         | Type                | Default  | Description                                                         |
| ------------ | ------------------- | -------- | ------------------------------------------------------------------- |
| duration     | number              | 20       | Animation duration in seconds. Higher value means slower scrolling. |
| direction    | "left" | "right"    | "left"   | Controls scrolling direction.                                       |
| pauseOnHover | boolean             | false    | Pauses animation when user hovers over the content.                 |
| className    | string              | ""       | Additional CSS classes.                                             |
| style        | React.CSSProperties | {}       | Custom inline styles for the container.                             |
| children     | ReactNode           | Required | Content to display in the infinite scroll.                          |

---

## Example with Props

```jsx
<InfiniteScroll
  duration={15}
  direction="right"
  pauseOnHover={true}
  className="custom-scroll"
  style={{
    padding: "10px"
  }}
>
  <div>React</div>
  <div>Node.js</div>
  <div>MongoDB</div>
  <div>Express</div>
</InfiniteScroll>
```

---

## Testing Locally

Build the package:

```bash
npm run build
```

Link the package:

```bash
npm link
```

Inside your React project:

```bash
npm link react-infinite-scroll
```

Run:

```bash
npm run dev
```

---

## Publishing

Login to npm:

```bash
npm login
```

Build package:

```bash
npm run build
```

Publish:

```bash
npm publish --access public
```

---

## Author

Himanshu Satpute

---

## License

MIT License © 2026 Himanshu Satpute
