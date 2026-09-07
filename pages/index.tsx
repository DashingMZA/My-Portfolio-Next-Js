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
        <meta property="og:title" content="ansh rathod" />
        <meta property="og:site_name" content="ansh rathod" />

        <title>ansh rathod</title>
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
