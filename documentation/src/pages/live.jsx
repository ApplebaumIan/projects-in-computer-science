import Layout from "@theme/Layout";
import React from "react";
import {DemoLineUp} from "./index.js";
import Head from "@docusaurus/Head";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

export default function WatchLive() {
    const {siteConfig} = useDocusaurusContext();
    const shareImage = new URL(
        "img/live-stream-thumbnail.png",
        new URL(siteConfig.baseUrl, siteConfig.url),
    ).toString();

    return (
        <Layout
            title={`Watch Live`}
            description="Watch senior CIS Temple Univerity students present their final projects.">
            <Head>
                <meta property="og:image" content={shareImage} />
                <meta name="twitter:image" content={shareImage} />
            </Head>
            <main>
                <div style={{zIndex: 100000, marginLeft: "5%", marginRight: "5%"}}>
                    <DemoLineUp />
                </div>
            </main>
        </Layout>
    );
}
