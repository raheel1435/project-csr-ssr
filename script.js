// Data representing blog content
const blogPosts = [
  {
    title: "Client-Side Rendering vs Server-Side Rendering: What’s the Difference?",
    text: "Client-side rendering (CSR) and server-side rendering (SSR) are two different ways of building modern websites. They control how content is delivered and displayed in the browser. Understanding the difference between them helps developers choose the right approach depending on performance, user experience, and search engine optimization."
  },
  {
    title: "What is Server-Side Rendering (SSR)?",
    text: "Server-side rendering means that the content of the webpage is created on the server before it is sent to the browser. When a user visits the page, they immediately see the content because it is already included in the HTML. This approach is fast for first-time visitors and works even if JavaScript is disabled."
  },
  {
    title: "What is Client-Side Rendering (CSR)?",
    text: "Client-side rendering means that the browser builds the page using JavaScript after the page loads. The HTML file itself contains very little content at first. JavaScript then runs and dynamically inserts the content into the page. This approach is common in modern web applications because it allows interactive and dynamic user experiences."
  },
  {
    title: "Key Differences",
    text: "The main difference between CSR and SSR is when the content becomes visible to the user. In SSR, content is visible immediately after loading. In CSR, users may see a blank page until JavaScript finishes running. SSR is generally better for SEO, while CSR is better for highly interactive applications."
  },
  {
    title: "Performance and User Experience",
    text: "SSR usually has faster time to first content because the HTML is already prepared. CSR may feel slower at the beginning but can be faster during interaction after the page loads. If JavaScript fails, SSR pages still work, but CSR pages may not display content at all."
  },
  {
    title: "Why Both Are Important",
    text: "Both CSR and SSR are important in modern web development. SSR is useful for blogs, news sites, and marketing pages where fast loading and SEO matter. CSR is useful for dashboards, apps, and platforms where users interact with data in real time. Many modern solutions combine both approaches."
  }
];

// Select container
const app = document.getElementById("app");

// Render content dynamically
blogPosts.forEach(post => {
    const article = document.createElement("article");

    const h2 = document.createElement("h2");
    h2.textContent = post.title;

    const p = document.createElement("p");
    p.textContent = post.text;

    article.appendChild(h2);
    article.appendChild(p);

    app.appendChild(article);
});
