module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "images": "images" });
  eleventyConfig.addPassthroughCopy({ "admin": "admin" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });
  eleventyConfig.addCollection("posts", function (collectionApi) {
    return collectionApi.getFilteredByGlob("src/posts/*.md").sort((a, b) => b.date - a.date);
  });
  eleventyConfig.addCollection("categoryPages", () => [
    { name: "Ghana", slug: "ghana" }, { name: "Politics", slug: "politics" },
    { name: "Business", slug: "business" }, { name: "Sports", slug: "sports" },
    { name: "Entertainment", slug: "entertainment" }, { name: "Education", slug: "education" },
    { name: "Lifestyle", slug: "lifestyle" }, { name: "World", slug: "world" },
    { name: "Technology", slug: "technology" }, { name: "Health", slug: "health" },
    { name: "Investigations", slug: "investigations" }, { name: "Opinion", slug: "opinion" }
  ]);
  eleventyConfig.addFilter("dateDisplay", value => {
    const d = new Date(value);
    return d.toLocaleDateString("en-GH", { day: "numeric", month: "short", year: "numeric" });
  });
  return {
    dir: { input: "src", includes: "_includes", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
