import lume from "https://deno.land/x/lume@v3.2.4/mod.ts";
import vento from "https://deno.land/x/lume@v3.2.4/plugins/vento.ts";

const site = lume({
  src: ".",
  dest: "_site",
  location: new URL("https://portfolio-forever-lume.deno.dev"),
});

site.use(vento());

// Copy static assets
site.copy("favicon.ico");
site.copy("robots.txt");
site.copy("styles.css");
site.copy("script.js");

export default site;
