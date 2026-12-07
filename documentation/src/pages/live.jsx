import Layout from "@theme/Layout";
import React from "react";
import {DemoLineUp} from "./index.js";

export default function WatchLive() {
    return (
        <Layout
            title={`Watch Live`}
            description="Watch senior CIS Temple Univerity students present their final projects.">
            <main>
                <div style={{zIndex: 100000, marginLeft: "5%", marginRight: "5%"}}>
                    <DemoLineUp />
                </div>
            </main>
        </Layout>
    );
}
