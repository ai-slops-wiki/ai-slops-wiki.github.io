import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

function filenameLabel(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const config: Config = {
  title: "AI Slops Wiki",
  tagline: "AI Slops Wiki",
  favicon: "img/favicon.ico",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://ai-slops-wiki.github.io",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "ai-slops-wiki", // Usually your GitHub org/user name.
  projectName: "ai-slops-wiki", // Usually your repo name.

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
            // Root-level docs belong to Wiki; each section generates its own tree.
            const docs = args.item.dirName === "."
              ? args.docs.filter((doc) => doc.sourceDirName === ".")
              : args.docs;
            const items = await defaultSidebarItemsGenerator({
              ...args,
              docs: docs.map((doc) => {
                const filename = args.numberPrefixParser(
                  doc.source.split("/").pop()!.replace(/\.mdx?$/, ""),
                ).filename;
                return {
                  ...doc,
                  frontMatter: {
                    ...doc.frontMatter,
                    sidebar_label: doc.frontMatter.sidebar_label ??
                      (filename === "index" ? "Overview" : filenameLabel(filename)),
                  },
                };
              }),
            });

            function formatCategories(sidebar: typeof items): typeof items {
              return sidebar.map((item) => item.type === "category"
                ? {
                    ...item,
                    label: filenameLabel(item.label),
                    items: formatCategories(item.items),
                  }
                : item);
            }

            return formatCategories(items);
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            "https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/",
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            "https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/",
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: "img/docusaurus-social-card.jpg",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "AI Slops Wiki",
      logo: {
        alt: "Slop",
        src: "img/Slop.png",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "wikiSidebar",
          position: "left",
          label: "Wiki",
        },
        {
          type: "docSidebar",
          sidebarId: "gameModsSidebar",
          position: "left",
          label: "Game Mods",
        },
        { to: "/blog", label: "Blog", position: "left" },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Docs",
          items: [
            {
              label: "Wiki",
              to: "/docs/",
            },
          ],
        },
        {
          title: "More",
          items: [
            {
              label: "Blog",
              to: "/blog",
            },
          ],
        },
      ],
      copyright: `Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
