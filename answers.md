# Laboratory 6 Questions

## Q1. Why does React Native use `View` and `Text` instead of `div` and `p`?

React Native builds mobile interfaces with native platform views instead of HTML in a browser. `View` is a general container for arranging content, while `Text` displays text. Using these components lets React Native render the screen with the appropriate native interface elements on each platform. Text must be placed inside a `Text` component.

## Q2. Why do we use `StyleSheet.create()` instead of plain JavaScript objects?

`StyleSheet.create()` keeps styles organized in one place and makes them easier to reuse and maintain. It also helps catch invalid style property names while developing. The styles still use JavaScript objects, with React Native property names such as `fontSize` and `backgroundColor`.

## Q3. What is the default `flexDirection` in React Native, and how is it different from the web?

React Native defaults to `flexDirection: 'column'`, so children are arranged from top to bottom. On the web, Flexbox defaults to `flex-direction: row`, arranging children from left to right.
