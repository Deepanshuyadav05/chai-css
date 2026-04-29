document.addEventListener("DOMContentLoaded", () => {
    console.log("hello")
    // 1. Traverse the DOM to find elements with chai-* classes
    const elements = document.querySelectorAll('[class*="chai-"]');

    elements.forEach(el => {
        // Create an array from classList to iterate safely while removing classes
        const classNames = Array.from(el.classList);

        classNames.forEach(className => {
            // 2. Identify all classes starting with chai-
            if (className.startsWith('chai-')) {
                // 3. Parse the class names and extract styling values
                const parts = className.split('-');

                // Ensure the class has a valid structure (e.g., chai-{property}-{value})
                if (parts.length >= 3) {
                    const propertyPrefix = parts[1];
                    // Join the remaining parts in case the value contains hyphens (e.g., light-blue)
                    const value = parts.slice(2).join('-');

                    // 4. Apply inline styles using JavaScript
                    applyChaiStyle(el, propertyPrefix, value);
                }

                // 5. Remove the original chai-* classes to clean up the DOM
                el.classList.remove(className);
            }
        });

        // Optional: Remove the class attribute entirely if it's empty
        if (el.classList.length === 0) {
            el.removeAttribute('class');
        }
    });
});

function applyChaiStyle(element, prefix, value) {
    // Helper function to append 'px' if the value is purely numerical
    const formatValue = (val) => !isNaN(val) ? `${val}px` : val;

    switch (prefix) {
        // Spacing Utilities (Padding & Margin)
        case 'p': element.style.padding = formatValue(value); break;
        case 'pt': element.style.paddingTop = formatValue(value); break;
        case 'pr': element.style.paddingRight = formatValue(value); break;
        case 'pb': element.style.paddingBottom = formatValue(value); break;
        case 'pl': element.style.paddingLeft = formatValue(value); break;

        case 'm': element.style.margin = formatValue(value); break;
        case 'mt': element.style.marginTop = formatValue(value); break;
        case 'mr': element.style.marginRight = formatValue(value); break;
        case 'mb': element.style.marginBottom = formatValue(value); break;
        case 'ml': element.style.marginLeft = formatValue(value); break;

        // Color Utilities
        case 'bg': element.style.backgroundColor = value; break;
        case 'text':
            // Check if it's an alignment utility or a color
            const alignments = ['left', 'center', 'right', 'justify'];
            if (alignments.includes(value)) {
                element.style.textAlign = value;
            } else {
                element.style.color = value;
            }
            break;

        // Typography
        case 'fs': element.style.fontSize = formatValue(value); break;
        case 'fw': element.style.fontWeight = value; break;

        // Borders & Radius
        case 'border':
            // If just a number is provided, assume solid black border of that width
            if (!isNaN(value)) element.style.border = `${value}px solid black`;
            else element.style.border = value;
            break;
        case 'br': element.style.borderRadius = formatValue(value); break;

        // Basic Layout
        case 'd': element.style.display = value; break;
        case 'flex': element.style.flexDirection = value; break;
        case 'justify': element.style.justifyContent = value; break;
        case 'align': element.style.alignItems = value; break;

        // Dimensions
        case 'w':
            element.style.width = value.includes('%') || value.includes('vw') ? value : formatValue(value);
            break;
        case 'h':
            element.style.height = value.includes('%') || value.includes('vh') ? value : formatValue(value);
            break;
    }
}