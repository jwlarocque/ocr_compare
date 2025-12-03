These are the original instructions for the OCR comparison project. You may not need to refer to them once you have already incorporated them into your implementation plan.

Using the latest versions of Svelte 5, SvelteKit, and the sveltekit static adapter, create a static page that will compare the OCR output of multiple OCR models/engines.  This output will be precomputed and provided in the `data` directory, and must be incorporated into the static page at build time (to allow a user to view the results by opening a local .html file).

The data directory will contain the following:
- an `img` directory, containing a number of document images - the file name sans extension will be used as the document name (e.g. `cia_marginalia.png` will be used as the document name `cia_marginalia`)
- a directory for each OCR model/engine, the name of which will be used as the model name, containing:
    - a `<document name>.md` file for each document
    - optionally, `info.txt` - a text file containing additional manually added information about the OCR model

The static page should allow a user to:
- select a document to view, via a dropdown of document names
- view the document image, including the ability to pan and zoom, in a pane on the left
- view the OCR output for two models, side by side (with the models selectable via a dropdown) in a pane on the right
    - view the manually added information about each model, at the top of the pane
    - change the output view between rendered markdown, raw text, and a diff of the raw text (you may want to use https://github.com/kpdecker/jsdiff)