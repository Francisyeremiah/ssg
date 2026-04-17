import { createElement as h } from "react";

function App(){
    return h(
        "div",{},h(
            "h1", {}, "Hello Microskills Developers"
        ),
        h(
            "p",{},"This is SSG"
        )
    );
}

export default App;