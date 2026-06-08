import { Metadata } from "next";
import css from "./page.module.css";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you are looking for does not exist.",
  openGraph: {
    title: "404 - Page Not Found",
    description: "The page you are looking for does not exist.",
    url: "/not-found",
    images: [
      {
        url: "https://eu-images.contentstack.com/v3/assets/blt6d90778a997de1cd/blt231ab13065c53e99/654e394f743b35040a1001d4/404_page_not_found-Rich_Townsend-Alamy.jpg?width=960&auto=webp&quality=80&format=jpg&disable=upscale",
        width: 1200,
        height: 630,
        alt: "Not-found page",
      },
    ],
  },
};

const NotFound = () => {
  return (
    <div className={css.container}>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description} style={{ textAlign: "center" }}>
        Sorry, the page you are looking for does not exist.
      </p>
    </div>
  );
};

export default NotFound;
