/** The worked example on the viewer page. `tests/tree-path.test.mjs` derives the output from the input. */
export const VIEWER_EXAMPLE_INPUT = `{
  "user": { "name": "Ada", "zip": "07030" },
  "items": [
    { "id": 1, "score": 9.5 },
    { "id": 2, "score": null }
  ]
}`;

export const VIEWER_EXAMPLE_OUTPUT = `root.user.name      string   "Ada"
root.user.zip       string   "07030"
root.items[0].id    number   1
root.items[0].score number   9.5
root.items[1].id    number   2
root.items[1].score null     null`;
