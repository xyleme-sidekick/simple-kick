/**
 * This example Kick will simply print all of the items currently selected
 * in Sidekick to a hard-coded, onscreen dialog box.
 *
 * This example is intended to show simply how you can register a Kick with
 * Sidekick as a React component.
 *
 * Your Kick should be defined as an ES6 module which, at minimum, exports
 * a function called `registerKicks`. This function should return an object
 * with a `kicks` property, which should be an array of the Kicks you want
 * to register with Sidekick. You can register more than one Kick at a time.
 */

import {useCallback, useEffect, useState} from "react";
import {createPortal} from "react-dom";

// This is only necessary for this example, normally we will use Create's UI components.
import './index.css';

/**
 * `SimpleKickComponent`
 * This variable is the Kick itself, the UI component that will be presented
 * to the end user within Sidekick. The Kick is a React component.
 *
 * The component itself is required to have the `onReady` prop, a function
 * that your Kick should call when it is ready to be executed.
 * When calling `onReady`, your component must pass an object with an `execute` property:
 * a function that defines the behavior of your Kick when it is activated by the end user.
 **/
const SimpleKickComponent = ({onReady}) => {
    /**
     * This is how we track whether our dialog should be open or closed.
     * The default is `false`, which is "closed".
     **/
    const [open, setOpen] = useState(false);
    /**
     * `execute`
     * This function is what will be wrapped in an object and passed
     * to the `onReady` prop, which will be run when the Kick is
     * activated in the Sidekick.
     *
     * This function can accept the `items` argument which will be a list
     * of items selected by the user in Sidekick when they activate this Kick.
     *
     * This function must be wrapped in React's `useCallback` hook.
     *
     * This particular function will simply log the list of items that
     * were selected by the user in Sidekick to the browser's DevTools.
     */
    const execute = useCallback((items) => {
        // This will print the currently-selected Sidekick items to the browser console, and open our dialog
        console.log('Sidekick items:', items);
        setOpen(true);
    }, []);

    const handleClose = useCallback(() => {
        // This will close the dialog
        setOpen(false);
    }, []);

    /**
     * This call to React's `useEffect` hook is what binds our `execute` function
     * to Sidekick for use.
     * It registers our `execute` function with Sidekick by wrapping the function
     * in an object, with the function being the value of the `execute` property,
     * and then passing to the `onReady` prop we received above.
     *
     * React's hooks system requires that any dependencies be declared explicitly as an array in
     * the second argument to the hook. In this case, we need both the `onReady` prop from our
     * component, as well as the `execute` function we declared above, so we must provide
     * `[onReady, execute]` as the second argument to the `useEffect` hook.
     *
     * `onReady({ execute })`` is the shorthand equivalent of `onReady({ execute: execute })``
     */
    useEffect(() => {
        onReady({execute})
    }, [onReady, execute]);

    if (!open) {
        return null;
    }

    /**
     * Here, we are returning some JSX to be shown when activating our kick (React component)
     * Normally, JSX would be transformed into child HTML nodes within the target HTML element that the parent of this component is using;
     * however, React's `createPortal()` functionality allows us to specify the exact place in the HTML that our JSX should be rendered.
     * In this case, we are saying that this JSX should be transformed into HTML as a direct child of the document body, because we will
     * show this as a dialog (see the index.css file).
     * 
     * https://react.dev/reference/react-dom/createPortal
     */
    return createPortal(
        <div className="simple-kick-dialog">
            <p>Hello world!</p>
            <a onClick={handleClose} href="#">Close</a>
        </div>, document.body);
}


/**
 * At minimum, our module must export a function called `registerKicks`.
 * This function should return an object with a `kicks` property, which
 * should be an array of the Kicks you want to register with Sidekick.
 *
 * Each Kick should be an object in the following form:
 *
 * ```
 * {
 *  id: <string> - The unique ID of your Kick
 *  name: <string> - The name of the Kick shown in Sidekick
 *  description: <string> - The description of the Kick shown in Sidekick
 *  position: <integer> - The preferred relative position of the Kick in Sidekick
 *  component: <function> - The React component of your Kick
 * }
 * ```
 *
 * You can register more than one Kick at a time.
 */
export const registerKicks = () => {
    return {
        kicks: [{
            id: 'simple-kick',
            name: 'Simple Kick',
            description: 'This is a simple kick',
            position: 1000,
            component: SimpleKickComponent
        }],
    };
};