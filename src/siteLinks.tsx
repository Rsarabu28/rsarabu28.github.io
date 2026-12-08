import { createContext, useContext, type ComponentPropsWithoutRef } from "react";
import { Link } from "react-router-dom";
import { asset } from "./content";

export const StandaloneArticleContext = createContext(false);

type SiteLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & { to: string };

export function SiteLink({ to, ...props }: SiteLinkProps) {
  const standaloneArticle = useContext(StandaloneArticleContext);
  // The clean article page is served directly. Other pages still use hash routes on GitHub Pages.
  return standaloneArticle ? <a href={asset(`#${to}`)} {...props} /> : <Link to={to} {...props} />;
}
