1. display = It specifies if and how an element is displayed (how it sits on the page and next to other elements).

2. block = start on a new line, take up the full width available. (e.g. h1, div, p, form, header, footer, section, ul, etc.)
    2a. You CAN set height, width, margin, and padding on these.
    2b. margin: 0 auto; centers them (if they have a width).

3. inline = do not start on a new line, they only take up the amount of width needed. (e.g. span, a, strong, em, etc.)
    3a. These elements we cannot use a height and width on.
    3b. Top/bottom margin doesn't push other things away, only left/right does.

4. inline-block = a mix of both: sits on the same line like inline, but you CAN set height and width like block. (e.g. buttons, cards, img, input)
    4a. Centered by putting text-align: center on the PARENT.
    4b. Good for small boxes you want side by side.

5. none = hides the element completely, like it was never there. It takes up no space.
    5a. Different from visibility: hidden; which hides it but still leaves an empty gap.
    5b. Used for things like dropdown menus or popups that show/hide.

6. flex = turns the element into a "flex container" that lines up its children in a single row (or column).
    6a. Goes on the PARENT; the children follow its rules.
    6b. justify-content = spacing along the row. align-items = alignment up/down.
    6c. Best for: navbars, centering things, putting cards side by side.

7. inline-flex = same as flex for the children, but the container itself acts inline (doesn't take the full width or start a new line).
    7a. Good for things like a button with an icon and text inside it.

8. grid = turns the element into a "grid container" that formats its children into rows AND columns.
    8a. Goes on the PARENT, like flex.
    8b. Example: grid-template-columns: 1fr 1fr 1fr; makes 3 equal columns.
    8c. Best for: full page layouts, photo galleries, dashboards.
    8d. Flex = one direction (row OR column). Grid = two directions (rows AND columns).

9. inline-grid = same as grid for the children, but the container acts inline.

10. table = makes an element behave like an HTML table, formatting data into rows and columns. (e.g. table)
    10a. table-row = acts like a row (tr).
    10b. table-cell = acts like a cell (td). Cells in a row stay side by side and match heights.
    10c. Mostly used for actual data tables now; flex/grid are better for layouts.

11. list-item = makes an element act like a list item, with a bullet point in front. (e.g. li)

12. contents = makes the element's box "disappear" but keeps its children, so they act like direct children of the grandparent.
    12a. Useful when a wrapper div is messing up your flex or grid layout.