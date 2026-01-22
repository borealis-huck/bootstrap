# Debugging

`npm run dev` starts the development server with the [`--inspect` flag](https://nodejs.org/en/learn/getting-started/debugging) to allow debugging the server-side code.

## Debugging source code

You can use different tools to debug, depending on your preference:

- Google Chrome, using [chrome://inspect](https://developer.chrome.com/docs/devtools/performance/nodejs#open-devtools-for-node).
- Visual Studio Code, using a [Node.js launch configuration](https://code.visualstudio.com/docs/editor/debugging#_launch-configurations).

With Code you can place breakpoints in the source code and step through right in your editor.

With Chrome you can use the same developer tools you use to debug frontend JavaScript. Go to the Sources tab to set breakpoints.

## Measure and debug performance problems

With Chrome you can [run a performance profile of the Node.js application](https://developer.chrome.com/docs/devtools/performance/nodejs#open-devtools-for-node).
This works much the same way as a performance profile of frontend code.

Refer to the Chrome documentation for instructions on how to run and [analyze a performance profile](https://developer.chrome.com/docs/devtools/performance/nodejs#analyze).

## Measure and debug memory problems

With Chrome you can also run various memory profiles to investigate:

- memory leaks
- frequent writes and garbage collections

Refer to the [Chrome documentation](https://developer.chrome.com/docs/devtools/memory-problems) for instructions on how to run and analyze memory profiles.
