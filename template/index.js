import { createRequire } from "module";

const require = createRequire(import.meta.url);
const lib = require("./build/Release/{{name}}.node");

export default lib;
export const { helloC } = lib;


// For test
lib.helloC();