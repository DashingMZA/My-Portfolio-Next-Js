import type { NextPage } from "next";

import AllProjects from "@/components/AllProjects";
import Contact from "@/components/Contact";
import Intro from "@/components/intro";
import UsefulProducts from "@/components/useful-products";
import Head from "next/head";
import { useRouter } from "next/router";
import Model from "../components/Model";
import { allHisProjects } from "../data/projects";

const Home: NextPage = () => {
  const router = useRouter();

  return (
    <div className="font-apple lowercase">
      <Head>
        <meta property="og:title" content="Ansh Rathod" />
        <meta property="og:site_name" content="Ansh Rathod" />
        <meta property="og:url" content="https://ansh.life" />

        <meta
          property="og:description"
          content="A full-stack developer, Building Seamless mobile & web applications."
        />

        <meta
          property="og:image"
          itemProp="image"
          content="https://ansh.life/intro_image_meta.png"
        />

        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@anshrathodfr" />
        <meta name="twitter:creator" content="@anshrathodfr" />
        <meta name="twitter:title" content="Ansh Rathod" />
        <meta
          name="twitter:description"
          content="A full-stack developer, Building Seamless mobile & web applications."
        />
        <meta
          name="twitter:image"
          itemProp="image"
          content="https://ansh.life/intro_image_meta.png"
        />
        <title>Ansh Rathod</title>
      </Head>

      <div>
        <Intro />

        <UsefulProducts />
        <AllProjects />
        <Contact />
        <Model
          isOpen={!!router.query.slug}
          project={allHisProjects.find(
            (project: any) => project.name.toLowerCase() == router.query.slug,
          )}
        />
      </div>
    </div>
  );
};

export default Home;
