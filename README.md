# CSR vs SSR Blog Project

## 📘 Project Overview
This project demonstrates the difference between **Client-Side Rendering (CSR)** and **Server-Side Rendering (SSR)** using plain HTML, CSS, and JavaScript.

Two versions of the same blog page are created:

- `ssr.html` → content is written directly in HTML (simulated SSR)
- `csr.html` → content is rendered dynamically using JavaScript (CSR)

Both pages display the **same content, layout, and styling**, but the rendering method is different.

---

## 🗂️ Project Structure


---

## 🌐 Rendering Approaches

### 🔹 Server-Side Rendering (SSR)
In `ssr.html`, all blog content is included directly in the HTML file.

**Characteristics:**
- Content is visible immediately when the page loads
- Works even if JavaScript is disabled
- Better for SEO because search engines can read the content directly

---

### 🔹 Client-Side Rendering (CSR)
In `csr.html`, the HTML contains an empty container and JavaScript dynamically inserts the content into the page.

**Characteristics:**
- Content appears after JavaScript loads and executes
- Requires JavaScript to function
- Common in modern web apps with dynamic user interaction

---

## ⚖️ Comparison

### 🚀 Performance
- **SSR:** Faster first contentful paint because content is already in HTML
- **CSR:** Slight delay because browser must load and run JavaScript first

---

### 🔍 SEO (Search Engine Optimization)
- **SSR:** Fully readable by search engine crawlers
- **CSR:** Crawlers may see empty content if JavaScript is not executed

---

### 👤 User Experience
- **SSR:** Immediate content display, more reliable
- **CSR:** Can show blank screen before content loads

---

## 🎯 Conclusion
Both CSR and SSR are important techniques in modern web development.

- Use **SSR** for blogs, landing pages, and SEO-focused sites
- Use **CSR** for interactive apps and dashboards

Modern frameworks often combine both approaches to get the best of both worlds.

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (DOM manipulation)

---

## 📌 How to Run the Project

1. Download or clone the repository
2. Open the project folder
3. Double-click:
   - `ssr.html` to view SSR version
   - `csr.html` to view CSR version

No server or installation is required.

---

## 👨‍🎓 Author
Raheel Shan – Client vs Server Rendering Comparison
